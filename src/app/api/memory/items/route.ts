import crypto from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  ensureUserWorkspace,
  getBusinessMemory,
  saveBusinessMemory,
} from "@/lib/workspace/workspace-service";
import type { KnowledgeItem, KnowledgeItemType } from "@/lib/workspace/types";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      itemType: KnowledgeItemType;
      title: string;
      contentText?: string;
      fileUrl?: string;
      folderId?: string | null;
    };

    const allowedTypes: KnowledgeItemType[] = [
      "document",
      "image",
      "pdf",
      "url",
      "folder",
      "sheet",
    ];
    if (!allowedTypes.includes(body.itemType)) {
      return NextResponse.json(
        { error: "Unsupported knowledge item type." },
        { status: 400 }
      );
    }

    const title = (body.title || "").trim();
    const fileUrl = (body.fileUrl || "").trim();
    if (!title && !fileUrl) {
      return NextResponse.json(
        { error: "Title or URL is required." },
        { status: 400 }
      );
    }

    let resolvedTitle = title || fileUrl;
    let resolvedContent = (body.contentText || "").trim();

    // For URL links, do a quick safe fetch for the page <title> if no title provided.
    if (body.itemType === "url" && fileUrl) {
      try {
        const parsed = new URL(
          fileUrl.startsWith("http") ? fileUrl : `https://${fileUrl}`
        );
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 3500);
          try {
            const resp = await fetch(parsed.toString(), {
              signal: controller.signal,
              headers: { "User-Agent": "KairoziBot/1.0" },
            });
            if (resp.ok) {
              const html = (await resp.text()).slice(0, 24000);
              const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
              if (titleMatch?.[1] && !title) {
                resolvedTitle = titleMatch[1].trim().slice(0, 120);
              }
              if (!resolvedContent) {
                const descMatch = html.match(
                  /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i
                );
                if (descMatch?.[1]) {
                  resolvedContent = descMatch[1].trim().slice(0, 600);
                }
              }
            }
          } finally {
            clearTimeout(timer);
          }
        }
      } catch {
        // Keep user-provided URL as title if remote fetch fails.
      }
    }

    const workspace = await ensureUserWorkspace(user);
    const current = await getBusinessMemory(workspace.id, workspace.name);

    const newItem: KnowledgeItem = {
      id: crypto.randomUUID(),
      itemType: body.itemType,
      title: resolvedTitle,
      contentText: resolvedContent,
      fileUrl:
        body.itemType === "url" && fileUrl && !fileUrl.startsWith("http")
          ? `https://${fileUrl}`
          : fileUrl,
      fileSizeBytes: Buffer.byteLength(resolvedContent, "utf-8"),
      folderId: body.folderId ?? null,
      createdAt: new Date().toISOString(),
    };

    const saved = await saveBusinessMemory(workspace.id, {
      ...current,
      items: [newItem, ...current.items],
    });

    return NextResponse.json({ item: newItem, items: saved.items });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not add knowledge item.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const id = new URL(request.url).searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Item id is required." },
        { status: 400 }
      );
    }

    const workspace = await ensureUserWorkspace(user);
    const current = await getBusinessMemory(workspace.id, workspace.name);
    const remaining = current.items.filter((item) => item.id !== id);

    const saved = await saveBusinessMemory(workspace.id, {
      ...current,
      items: remaining,
    });

    return NextResponse.json({ ok: true, items: saved.items });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not delete knowledge item.",
      },
      { status: 500 }
    );
  }
}
