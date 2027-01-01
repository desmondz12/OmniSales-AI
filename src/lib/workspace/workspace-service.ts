import { createAdminClient } from "@/lib/supabase/admin";
import {
  createDefaultBusinessMemory,
  type BusinessMemoryData,
} from "@/lib/workspace/types";

const MEMORY_BUCKET = "workspace-assets";

export interface UserWorkspaceRecord {
  id: string;
  name: string;
  slug: string;
  ownerEmail: string;
  plan: string;
  status: string;
}

function slugifyWorkspace(name: string, suffix: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  return `${base || "kairozi-biz"}-${suffix}`;
}

/**
 * Ensures the authenticated user has a live row in public.workspaces.
 * Uses the server-only admin client so new users are provisioned automatically on first login.
 */
export async function ensureUserWorkspace(user: {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, unknown>;
}): Promise<UserWorkspaceRecord> {
  const email = (user.email || "").trim().toLowerCase();
  const metadata = (user.user_metadata || {}) as Record<string, unknown>;
  const businessName =
    typeof metadata.business_name === "string" && metadata.business_name.trim()
      ? metadata.business_name.trim()
      : email.includes("@")
        ? email.split("@")[0]
        : "My Business";

  const admin = createAdminClient();
  if (!admin) {
    return {
      id: user.id,
      name: businessName,
      slug: slugifyWorkspace(businessName, user.id.slice(0, 8)),
      ownerEmail: email,
      plan: "Trial",
      status: "active",
    };
  }

  const { data: existing } = await admin
    .from("workspaces")
    .select("id, name, slug, owner_email, plan, status")
    .ilike("owner_email", email)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (existing) {
    return {
      id: existing.id,
      name: existing.name,
      slug: existing.slug,
      ownerEmail: existing.owner_email,
      plan: existing.plan,
      status: existing.status,
    };
  }

  const newSlug = slugifyWorkspace(
    businessName,
    user.id.replace(/-/g, "").slice(0, 8)
  );

  const { data: created, error } = await admin
    .from("workspaces")
    .insert({
      name: businessName,
      slug: newSlug,
      owner_email: email,
      plan: "Trial",
      status: "active",
      mrr: 0,
      ai_token_limit: 100000,
      ai_tokens_used: 0,
    })
    .select("id, name, slug, owner_email, plan, status")
    .single();

  if (error || !created) {
    return {
      id: user.id,
      name: businessName,
      slug: newSlug,
      ownerEmail: email,
      plan: "Trial",
      status: "active",
    };
  }

  return {
    id: created.id,
    name: created.name,
    slug: created.slug,
    ownerEmail: created.owner_email,
    plan: created.plan,
    status: created.status,
  };
}

function memoryBlobPath(workspaceId: string): string {
  return `${workspaceId}/business-memory.json`;
}

/**
 * Loads Business Memory for a workspace.
 * Reads from Supabase Storage (workspace-assets/{workspaceId}/business-memory.json)
 * and merges defaults cleanly so every client gets live cloud persistence immediately.
 */
export async function getBusinessMemory(
  workspaceId: string,
  businessName: string
): Promise<BusinessMemoryData> {
  const defaults = createDefaultBusinessMemory(businessName);
  const admin = createAdminClient();
  if (!admin) return defaults;

  try {
    const { data, error } = await admin.storage
      .from(MEMORY_BUCKET)
      .download(memoryBlobPath(workspaceId));

    if (error || !data) {
      return defaults;
    }

    const rawText = await data.text();
    const parsed = JSON.parse(rawText) as Partial<BusinessMemoryData>;

    return {
      profile: {
        ...defaults.profile,
        ...(parsed.profile || {}),
        paymentMethods: {
          ...defaults.profile.paymentMethods,
          ...(parsed.profile?.paymentMethods || {}),
        },
        deliveryZones: Array.isArray(parsed.profile?.deliveryZones)
          ? parsed.profile.deliveryZones
          : defaults.profile.deliveryZones,
        catalog: Array.isArray(parsed.profile?.catalog)
          ? parsed.profile.catalog
          : defaults.profile.catalog,
      },
      brandKit: {
        ...defaults.brandKit,
        ...(parsed.brandKit || {}),
        colors:
          Array.isArray(parsed.brandKit?.colors) &&
          parsed.brandKit.colors.length > 0
            ? parsed.brandKit.colors
            : defaults.brandKit.colors,
      },
      ownerMemory: {
        ...defaults.ownerMemory,
        ...(parsed.ownerMemory || {}),
      },
      items: Array.isArray(parsed.items) ? parsed.items : [],
      dailyAnswers: Array.isArray(parsed.dailyAnswers)
        ? parsed.dailyAnswers
        : [],
      updatedAt: parsed.updatedAt || defaults.updatedAt,
    };
  } catch {
    return defaults;
  }
}

/**
 * Persists Business Memory durably to Supabase Storage and syncs workspace name if changed.
 * Also dual-writes to v2 Postgres tables (`business_profiles`, `brand_kits`) if the SQL migration has been applied.
 */
export async function saveBusinessMemory(
  workspaceId: string,
  memory: BusinessMemoryData
): Promise<BusinessMemoryData> {
  const admin = createAdminClient();
  const next: BusinessMemoryData = {
    ...memory,
    updatedAt: new Date().toISOString(),
  };

  if (!admin) return next;

  const payload = Buffer.from(JSON.stringify(next, null, 2), "utf-8");
  const { error: uploadError } = await admin.storage
    .from(MEMORY_BUCKET)
    .upload(memoryBlobPath(workspaceId), payload, {
      contentType: "application/json",
      upsert: true,
    });

  if (uploadError) {
    throw new Error(`Failed to save Business Memory: ${uploadError.message}`);
  }

  // Keep workspace display name aligned if updated in Business Profile.
  if (next.profile.businessName.trim()) {
    await admin
      .from("workspaces")
      .update({
        name: next.profile.businessName.trim(),
        updated_at: next.updatedAt,
      })
      .eq("id", workspaceId);
  }

  // Best-effort dual-write into v2 SQL tables when migration is present.
  try {
    await admin.from("business_profiles").upsert({
      workspace_id: workspaceId,
      business_name: next.profile.businessName,
      category: next.profile.category,
      primary_language: next.profile.primaryLanguage,
      working_hours: next.profile.workingHours,
      escalation_phone: next.profile.escalationPhone,
      delivery_zones: next.profile.deliveryZones,
      catalog: next.profile.catalog,
      payment_methods: next.profile.paymentMethods,
      updated_at: next.updatedAt,
    });
    await admin.from("brand_kits").upsert({
      workspace_id: workspaceId,
      logo_url: next.brandKit.logoUrl,
      colors: next.brandKit.colors,
      voice_guide: next.brandKit.voiceGuide,
      description: next.brandKit.description,
      value_prop: next.brandKit.valueProp,
      owner_memory: next.ownerMemory,
      daily_answers: next.dailyAnswers,
      updated_at: next.updatedAt,
    });
  } catch {
    // Tables not migrated yet; Storage JSON remains the live durable store.
  }

  return next;
}
