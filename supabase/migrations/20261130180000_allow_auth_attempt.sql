CREATE OR REPLACE FUNCTION public.allow_auth_attempt(
  rate_key text,
  max_attempts integer,
  window_seconds integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  v_now timestamptz := clock_timestamp();
  allowed boolean;
BEGIN
  INSERT INTO public.auth_rate_limits AS limits (key, attempts)
  VALUES (rate_key, ARRAY[v_now])
  ON CONFLICT (key) DO UPDATE
  SET attempts = array_append(
    ARRAY(
      SELECT recent_attempt
      FROM unnest(limits.attempts) AS recent(recent_attempt)
      WHERE recent_attempt > v_now - make_interval(secs => window_seconds)
    ),
    v_now
  )
  WHERE cardinality(
    ARRAY(
      SELECT recent_attempt
      FROM unnest(limits.attempts) AS recent(recent_attempt)
      WHERE recent_attempt > v_now - make_interval(secs => window_seconds)
    )
  ) < max_attempts
  RETURNING true INTO allowed;

  RETURN COALESCE(allowed, false);
END;
$$;

REVOKE ALL ON FUNCTION public.allow_auth_attempt(text, integer, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.allow_auth_attempt(text, integer, integer) TO service_role;

NOTIFY pgrst, 'reload schema';
