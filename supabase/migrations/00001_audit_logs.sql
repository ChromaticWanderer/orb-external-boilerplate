-- Audit logs table for tracking user actions
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  action text not null,
  entity_type text not null,
  entity_id text not null,
  user_id uuid not null,
  metadata jsonb default '{}',
  ip_address inet,
  created_at timestamptz default now()
);

-- Indexes for common queries
create index idx_audit_logs_user_id on audit_logs(user_id);
create index idx_audit_logs_entity on audit_logs(entity_type, entity_id);
create index idx_audit_logs_action on audit_logs(action);
create index idx_audit_logs_created_at on audit_logs(created_at desc);

-- Enable RLS
alter table audit_logs enable row level security;

-- Users can only read their own audit logs
create policy "Users can read own audit logs"
  on audit_logs
  for select
  using (auth.uid() = user_id);

-- Only service role can insert (via admin client)
-- No insert policy needed — admin client bypasses RLS
