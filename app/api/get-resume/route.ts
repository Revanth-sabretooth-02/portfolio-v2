import { NextResponse } from "next/server";

export async function POST() {
  try {
    // Reads from .env.local / Vercel Environment Variables (100% free, no GCP billing required)
    const resumeUrl = process.env.PRIVATE_RESUME_URL;

    if (!resumeUrl) {
      return NextResponse.json(
        { error: "Resume link is not configured in PRIVATE_RESUME_URL." },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: resumeUrl }, { status: 200 });
  } catch (error) {
    console.error("Error serving secure resume link:", error);
    return NextResponse.json(
      { error: "Failed to fetch secure document" },
      { status: 500 }
    );
  }
}