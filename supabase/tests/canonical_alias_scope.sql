-- Run only against the isolated in-memory PostgreSQL database from
-- scripts/test-ranking-limits.mjs after all migrations have been applied.
BEGIN;
SET LOCAL search_path TO public;
SET LOCAL row_security TO on;
TRUNCATE public.reviews, public.model_aliases;

INSERT INTO public.model_aliases
  (canonical_marque, canonical_famille, canonical_modele, canonical_my,
   alias_marque, alias_famille, alias_modele)
VALUES
  ('VWFixture', 'Multivan', 'Multivan', 2025, 'VWFixture', 'Multivan', 'Caravelle'),
  ('JaecooFixture', '7', '7', NULL, 'JaecooFixture', 'J7', 'J7');

INSERT INTO public.reviews
  ("MY", "Marque", "Famille", "Modele", "Puissance", "Type",
   "Transmission", "Testeur", "Test_date", "Score")
VALUES
  (2025, 'VWFixture', 'Multivan', 'Multivan', 150, 'Diesel', 'Automatique', 'Canonical VW', DATE '2025-01-01', 80),
  (2025, 'VWFixture', 'Multivan', 'Caravelle', 150, 'Diesel', 'Automatique', 'Alias VW', DATE '2025-01-02', 80),
  (2025, 'JaecooFixture', '7', '7', 150, 'Essence', 'Automatique', 'Canonical Jaecoo', DATE '2025-01-03', 80),
  (2025, 'JaecooFixture', 'J7', 'J7', 150, 'Essence', 'Automatique', 'Alias Jaecoo', DATE '2025-01-04', 80);

DO $$
DECLARE
  multivan_family record;
  caravelle_model record;
  multivan_model record;
  jaecoo_family record;
BEGIN
  SELECT * INTO STRICT multivan_family
  FROM public.get_full_context_by_slugs_v4('vwfixture', 'multivan');
  IF multivan_family.is_alias IS DISTINCT FROM FALSE THEN
    RAISE EXCEPTION 'A model-only alias must not mark its canonical family as an alias: %',
      to_jsonb(multivan_family);
  END IF;

  SELECT * INTO STRICT caravelle_model
  FROM public.get_full_context_by_slugs_v4('vwfixture', 'multivan', 2025, 'caravelle');
  IF caravelle_model.is_alias IS DISTINCT FROM TRUE
    OR caravelle_model.canonical_famille <> 'Multivan'
    OR caravelle_model.canonical_modele <> 'Multivan' THEN
    RAISE EXCEPTION 'The Caravelle model alias must resolve to the Multivan model: %',
      to_jsonb(caravelle_model);
  END IF;

  SELECT * INTO STRICT multivan_model
  FROM public.get_full_context_by_slugs_v4('vwfixture', 'multivan', 2025, 'multivan');
  IF multivan_model.is_alias IS DISTINCT FROM FALSE THEN
    RAISE EXCEPTION 'The canonical Multivan model must not be marked as an alias: %',
      to_jsonb(multivan_model);
  END IF;

  SELECT * INTO STRICT jaecoo_family
  FROM public.get_full_context_by_slugs_v4('jaecoofixture', 'j7');
  IF jaecoo_family.is_alias IS DISTINCT FROM TRUE
    OR jaecoo_family.canonical_famille <> '7' THEN
    RAISE EXCEPTION 'A distinct-family alias must still resolve at family level: %',
      to_jsonb(jaecoo_family);
  END IF;
END;
$$;

ROLLBACK;
