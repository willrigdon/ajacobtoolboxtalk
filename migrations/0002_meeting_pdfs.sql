create table if not exists meeting_pdfs (
  id text primary key,
  filename text not null,
  pdf bytea not null,
  created_at timestamptz not null default now()
);
