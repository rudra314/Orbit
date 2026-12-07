-- Defence in depth for Supabase-hosted deployments.
--
-- Supabase exposes every table in the `public` schema through its own REST API,
-- authenticated by the anon key. That key is shipped to every browser by design
-- (NEXT_PUBLIC_SUPABASE_ANON_KEY), so without row-level security anyone holding
-- it could read or write Orbit's tables directly, bypassing permissionService.
--
-- Enable RLS on every table with NO policies: the API role is then denied
-- everything. Orbit itself is unaffected — Prisma connects as the table owner,
-- which bypasses RLS — so all real authorization stays in permissionService.
--
-- Idempotent: re-enabling RLS on a table that already has it is a no-op.
-- Tables added by FUTURE migrations are not covered; each must repeat the
-- ENABLE (see the guardrails in CLAUDE.md).
DO $$
DECLARE t record;
BEGIN
  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.tablename);
  END LOOP;
END $$;
