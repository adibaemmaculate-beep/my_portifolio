import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getContent, saveContent, type SiteContent } from "@/lib/content";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

function isAuthorized(req: NextRequest): boolean {
  const auth = req.headers.get("authorization");
  if (!auth) return false;
  const token = auth.replace("Bearer ", "");
  return token === ADMIN_PASSWORD;
}

// GET — public, returns all content
export async function GET() {
  try {
    const content = getContent();
    return NextResponse.json(content);
  } catch {
    return NextResponse.json({ error: "Failed to read content" }, { status: 500 });
  }
}

// PUT — protected, updates content
export async function PUT(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as SiteContent;
    saveContent(body);
    revalidatePath("/");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}

// PATCH — protected, updates a single section
export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { section, data } = (await req.json()) as {
      section: keyof SiteContent;
      data: unknown;
    };

    if (!section || !data) {
      return NextResponse.json(
        { error: "Missing section or data" },
        { status: 400 }
      );
    }

    const content = getContent();
    (content as Record<keyof SiteContent, SiteContent[keyof SiteContent]>)[section] =
      data as SiteContent[typeof section];
    saveContent(content);
    revalidatePath("/");

    return NextResponse.json({ success: true, section });
  } catch {
    return NextResponse.json({ error: "Failed to update section" }, { status: 500 });
  }
}
