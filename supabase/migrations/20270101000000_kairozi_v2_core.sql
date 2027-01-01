-- ==============================================================================
-- KAIROZI v2 CORE SCHEMA MIGRATION
-- Multi-tenant Business Memory, Social Connections, 7 Agents, Chat & XAF Billing
-- ==============================================================================

create extension if not exists "pgcrypto";

-- 1. BUSINESS PROFILES (1:1 per workspace)
create table if not exists public.business_profiles (
    workspace_id uuid primary key references public.workspaces(id) on delete cascade,
    business_name text not null,
    category text default '' not null,
    primary_language text default 'bilingual' not null, -- 'en' | 'fr' | 'bilingual'
    working_hours text default 'Mon-Sat, 8:00 AM - 7:00 PM WAT' not null,
    escalation_phone text default '' not null,
    delivery_zones jsonb default '[]'::jsonb not null,
    catalog jsonb default '[]'::jsonb not null,
    payment_methods jsonb default '{}'::jsonb not null,
    created_at timestamptz default now() not null,
    updated_at timestamptz default now() not null
);

-- 2. BRAND KITS & OWNER MEMORY (1:1 per workspace)
create table if not exists public.brand_kits (
    workspace_id uuid primary key references public.workspaces(id) on delete cascade,
    logo_url text default '' not null,
    colors jsonb default '["#0071E3","#0F172A","#10B981"]'::jsonb not null,
    voice_guide text default '' not null,
    description text default '' not null,
    value_prop text default '' not null,
    owner_memory jsonb default '{"currentFocus":[],"preferences":[],"promoRules":[]}'::jsonb not null,
    daily_answers jsonb default '[]'::jsonb not null,
    created_at timestamptz default now() not null,
    updated_at timestamptz default now() not null
);

-- 3. KNOWLEDGE ITEMS (Documents, Uploaded Files, Scraped URLs, Folders)
create table if not exists public.knowledge_items (
    id uuid primary key default gen_random_uuid(),
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    item_type text not null, -- 'document' | 'image' | 'pdf' | 'url' | 'folder' | 'sheet'
    title text not null,
    content_text text default '' not null,
    file_url text default '' not null,
    file_size_bytes bigint default 0 not null,
    folder_id uuid references public.knowledge_items(id) on delete set null,
    metadata jsonb default '{}'::jsonb not null,
    created_at timestamptz default now() not null,
    updated_at timestamptz default now() not null
);

create index if not exists idx_knowledge_items_workspace on public.knowledge_items(workspace_id, created_at desc);

-- 4. SOCIAL CONNECTIONS (6 Channels: WhatsApp, Instagram, Facebook, TikTok, X, LinkedIn)
create table if not exists public.social_connections (
    id uuid primary key default gen_random_uuid(),
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    platform text not null, -- 'whatsapp' | 'instagram' | 'facebook' | 'tiktok' | 'x' | 'linkedin'
    account_id text not null,
    handle text default '' not null,
    account_name text default '' not null,
    avatar_url text default '' not null,
    access_token_enc text not null,
    refresh_token_enc text default '' not null,
    token_expires_at timestamptz,
    execution_mode text default 'approval' not null, -- 'autopilot' | 'approval'
    status text default 'connected' not null, -- 'connected' | 'reconnect_needed' | 'disconnected'
    metadata jsonb default '{}'::jsonb not null,
    created_at timestamptz default now() not null,
    updated_at timestamptz default now() not null,
    constraint unique_v2_workspace_platform unique (workspace_id, platform)
);

-- 5. AGENT CONFIGS (Per-Agent Rules for Dan + 6 Specialists)
create table if not exists public.agent_configs (
    id uuid primary key default gen_random_uuid(),
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    agent_slug text not null, -- 'dan' | 'watti' | 'isla' | 'fabi' | 'tikka' | 'xander' | 'lynn'
    is_enabled boolean default true not null,
    approval_mode text default 'approval' not null,
    escalation_threshold_xaf int default 150000 not null,
    custom_rules text default '' not null,
    created_at timestamptz default now() not null,
    updated_at timestamptz default now() not null,
    constraint unique_workspace_agent_config unique (workspace_id, agent_slug)
);

-- 6. AGENT THREADS & MESSAGES (1-on-1 Owner-to-Agent Chat)
create table if not exists public.agent_threads (
    id uuid primary key default gen_random_uuid(),
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    agent_slug text not null,
    title text not null,
    is_pinned boolean default false not null,
    last_message_at timestamptz default now() not null,
    created_at timestamptz default now() not null
);

create index if not exists idx_agent_threads_workspace on public.agent_threads(workspace_id, last_message_at desc);

create table if not exists public.agent_messages (
    id uuid primary key default gen_random_uuid(),
    thread_id uuid references public.agent_threads(id) on delete cascade not null,
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    role text not null, -- 'user' | 'assistant'
    content text not null,
    tool_calls jsonb default '[]'::jsonb not null,
    created_at timestamptz default now() not null
);

create index if not exists idx_agent_messages_thread on public.agent_messages(thread_id, created_at asc);

-- 7. AUTOMATIONS & APPROVALS & MORNING BRIEFS
create table if not exists public.automations (
    id uuid primary key default gen_random_uuid(),
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    agent_slug text not null,
    name text not null,
    description text default '' not null,
    trigger_type text not null, -- 'schedule' | 'inbound_dm'
    cron_expr text default '' not null,
    is_active boolean default true not null,
    last_run_at timestamptz,
    created_at timestamptz default now() not null
);

create table if not exists public.approval_items (
    id uuid primary key default gen_random_uuid(),
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    agent_slug text not null,
    platform text not null,
    item_type text not null, -- 'post' | 'dm_reply'
    title text default '' not null,
    caption text not null,
    media_urls jsonb default '[]'::jsonb not null,
    scheduled_for timestamptz,
    status text default 'pending' not null, -- 'pending' | 'approved' | 'published' | 'rejected'
    created_at timestamptz default now() not null,
    updated_at timestamptz default now() not null
);

create table if not exists public.morning_briefs (
    id uuid primary key default gen_random_uuid(),
    workspace_id uuid references public.workspaces(id) on delete cascade not null,
    brief_date date not null,
    summary_md text not null,
    metrics jsonb default '{}'::jsonb not null,
    delivered_via jsonb default '[]'::jsonb not null,
    created_at timestamptz default now() not null,
    constraint unique_workspace_brief_date unique (workspace_id, brief_date)
);

-- 8. SUBSCRIPTIONS (NotchPay XAF Billing)
create table if not exists public.subscriptions (
    workspace_id uuid primary key references public.workspaces(id) on delete cascade,
    plan_id text default 'trial' not null, -- 'trial' | 'monthly' | 'quarterly' | 'yearly'
    amount_xaf int default 0 not null,
    provider text default 'notchpay' not null,
    notchpay_ref text default '' not null,
    status text default 'trialing' not null, -- 'trialing' | 'active' | 'past_due' | 'cancelled'
    period_end timestamptz,
    created_at timestamptz default now() not null,
    updated_at timestamptz default now() not null
);

-- 9. ENABLE ROW LEVEL SECURITY
alter table public.business_profiles enable row level security;
alter table public.brand_kits enable row level security;
alter table public.knowledge_items enable row level security;
alter table public.social_connections enable row level security;
alter table public.agent_configs enable row level security;
alter table public.agent_threads enable row level security;
alter table public.agent_messages enable row level security;
alter table public.automations enable row level security;
alter table public.approval_items enable row level security;
alter table public.morning_briefs enable row level security;
alter table public.subscriptions enable row level security;

-- Workspace owner / Super Admin RLS policies (matched by workspace.owner_email or JWT email)
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'business_profiles','brand_kits','knowledge_items','social_connections',
    'agent_configs','agent_threads','agent_messages','automations',
    'approval_items','morning_briefs','subscriptions'
  ]
  loop
    execute format(
      'drop policy if exists "Workspace owner full access" on public.%I;
       create policy "Workspace owner full access" on public.%I for all
       using (
         exists (
           select 1 from public.workspaces w
           where w.id = public.%I.workspace_id
             and lower(w.owner_email) = lower(coalesce(auth.jwt() ->> ''email'', ''''))
         )
         or lower(coalesce(auth.jwt() ->> ''email'', '''')) = ''codercoderdev@gmail.com''
       );',
      tbl, tbl, tbl
    );
  end loop;
end $$;
