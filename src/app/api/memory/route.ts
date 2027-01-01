import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  ensureUserWorkspace,
  getBusinessMemory,
  saveBusinessMemory,
} from "@/lib/workspace/workspace-service";
import {
  computeProfileCompletion,
  type BrandKitData,
  type BusinessProfileData,
  type DailyQuestionAnswer,
  type OwnerMemoryData,
} from "@/lib/workspace/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const workspace = await ensureUserWorkspace(user);
    const memory = await getBusinessMemory(workspace.id, workspace.name);
    const completion = computeProfileCompletion(memory);

    return NextResponse.json({
      workspace,
      memory,
      completion,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not load Business Memory.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      profile?: Partial<BusinessProfileData>;
      brandKit?: Partial<BrandKitData>;
      ownerMemory?: Partial<OwnerMemoryData>;
      ownerMemoryNote?: string;
      dailyAnswer?: Omit<DailyQuestionAnswer, "answeredAt">;
    };

    const workspace = await ensureUserWorkspace(user);
    const current = await getBusinessMemory(workspace.id, workspace.name);

    const updatedProfile: BusinessProfileData = body.profile
      ? {
          ...current.profile,
          ...body.profile,
          paymentMethods: body.profile.paymentMethods
            ? {
                ...current.profile.paymentMethods,
                ...body.profile.paymentMethods,
              }
            : current.profile.paymentMethods,
          deliveryZones: Array.isArray(body.profile.deliveryZones)
            ? body.profile.deliveryZones
            : current.profile.deliveryZones,
          catalog: Array.isArray(body.profile.catalog)
            ? body.profile.catalog
            : current.profile.catalog,
        }
      : current.profile;

    const updatedBrandKit: BrandKitData = body.brandKit
      ? {
          ...current.brandKit,
          ...body.brandKit,
          colors: Array.isArray(body.brandKit.colors)
            ? body.brandKit.colors
            : current.brandKit.colors,
        }
      : current.brandKit;

    let updatedOwnerMemory: OwnerMemoryData = body.ownerMemory
      ? {
          currentFocus: Array.isArray(body.ownerMemory.currentFocus)
            ? body.ownerMemory.currentFocus
            : current.ownerMemory.currentFocus,
          preferences: Array.isArray(body.ownerMemory.preferences)
            ? body.ownerMemory.preferences
            : current.ownerMemory.preferences,
          promoRules: Array.isArray(body.ownerMemory.promoRules)
            ? body.ownerMemory.promoRules
            : current.ownerMemory.promoRules,
        }
      : current.ownerMemory;

    if (typeof body.ownerMemoryNote === "string" && body.ownerMemoryNote.trim()) {
      const note = body.ownerMemoryNote.trim();
      const lower = note.toLowerCase();
      if (
        lower.includes("promo") ||
        lower.includes("discount") ||
        lower.includes("sale") ||
        lower.includes("offer")
      ) {
        updatedOwnerMemory = {
          ...updatedOwnerMemory,
          promoRules: [note, ...updatedOwnerMemory.promoRules].slice(0, 12),
        };
      } else if (
        lower.includes("prefer") ||
        lower.includes("always") ||
        lower.includes("never") ||
        lower.includes("tone")
      ) {
        updatedOwnerMemory = {
          ...updatedOwnerMemory,
          preferences: [note, ...updatedOwnerMemory.preferences].slice(0, 12),
        };
      } else {
        updatedOwnerMemory = {
          ...updatedOwnerMemory,
          currentFocus: [note, ...updatedOwnerMemory.currentFocus].slice(0, 12),
        };
      }
    }

    let updatedDailyAnswers = current.dailyAnswers;
    if (body.dailyAnswer && body.dailyAnswer.answer.trim()) {
      const entry: DailyQuestionAnswer = {
        questionId: body.dailyAnswer.questionId,
        question: body.dailyAnswer.question,
        answer: body.dailyAnswer.answer.trim(),
        answeredAt: new Date().toISOString(),
      };
      updatedDailyAnswers = [
        entry,
        ...current.dailyAnswers.filter(
          (a) => a.questionId !== entry.questionId
        ),
      ];
    }

    const saved = await saveBusinessMemory(workspace.id, {
      ...current,
      profile: updatedProfile,
      brandKit: updatedBrandKit,
      ownerMemory: updatedOwnerMemory,
      dailyAnswers: updatedDailyAnswers,
    });

    return NextResponse.json({
      workspace,
      memory: saved,
      completion: computeProfileCompletion(saved),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not save Business Memory.",
      },
      { status: 500 }
    );
  }
}
