import crypto from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import {
  ensureUserWorkspace,
  getBusinessMemory,
  saveBusinessMemory,
} from "@/lib/workspace/workspace-service";
import type { KnowledgeItem, KnowledgeItemType } from "@/lib/workspace/types";

export const dynamic = "force-dynamic";

const BUCKET = "workspace-assets";
const MAX_BYTES = 12 * 1024 * 1024; // 12 MB

function detectItemType(mime: string, filename: string): KnowledgeItemType {
  const lower = filename.toLowerCase();
  if (mime.startsWith("image/") || /\.(png|jpe?g|webp|gif|svg)$/.test(lower)) {
    return "image";
  }
  if (mime === "application/pdf" || lower.endsWith(".pdf")) {
    return "pdf";
  }
  if (/\.(csv|xlsx?|tsv)$/.test(lower)) {
    return "sheet";
  }
  return "document";
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient();
    if (!admin) {
      return NextResponse.json(
        { error: "Storage service is not configured." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const purpose = String(formData.get("purpose") || "knowledge"); // 'knowledge' | 'logo'

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file was uploaded." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File must be smaller than 12 MB." },
        { status: 400 }
      );
    }

    const workspace = await ensureUserWorkspace(user);
    const safeExt = (file.name.split(".").pop() || "bin")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 8);
    const folder = purpose === "logo" ? "logos" : "files";
    const storagePath = `${workspace.id}/${folder}/${Date.now()}-${crypto
      .randomBytes(4)
      .toString("hex")}.${safeExt || "bin"}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { error: uploadError } = await admin.storage
      .from(BUCKET)
      .upload(storagePath, buffer, {
        contentType: file.type || "application/octet-stream",
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: `Upload failed: ${uploadError.message}` },
        { status: 500 }
      );
    }

    const {
      data: { publicUrl },
    } = admin.storage.from(BUCKET).getPublicUrl(storagePath);

    const current = await getBusinessMemory(workspace.id, workspace.name);

    if (purpose === "logo") {
      const saved = await saveBusinessMemory(workspace.id, {
        ...current,
        brandKit: {
          ...current.brandKit,
          logoUrl: publicUrl,
        },
      });
      return NextResponse.json({
        url: publicUrl,
        brandKit: saved.brandKit,
      });
    }

    const itemType = detectItemType(file.type, file.name);
    let contentText = "";
    if (
      file.type.startsWith("text/") ||
      /\.(txt|md|csv|json)$/i.test(file.name)
    ) {
      contentText = buffer.toString("utf-8").slice(0, 12000);
    }

    const newItem: KnowledgeItem = {
      id: crypto.randomUUID(),
      itemType,
      title: file.name,
      contentText,
      fileUrl: publicUrl,
      fileSizeBytes: file.size,
      folderId: null,
      createdAt: new Date().toISOString(),
    };

    const saved = await saveBusinessMemory(workspace.id, {
      ...current,
      items: [newItem, ...current.items],
    });

    return NextResponse.json({
      url: publicUrl,
      item: newItem,
      items: saved.items,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Upload failed.",
      },
      { status: 500 }
    );
  }
}
