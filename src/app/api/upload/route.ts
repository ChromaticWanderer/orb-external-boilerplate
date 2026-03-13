import { NextResponse } from "next/server";
import { generatePresignedUploadUrl } from "@/lib/upload/presigned";

export async function POST(request: Request) {
  try {
    const { fileName, contentType } = await request.json();

    if (!fileName || !contentType) {
      return NextResponse.json(
        { error: "fileName and contentType are required" },
        { status: 400 }
      );
    }

    // Generate a unique key to avoid collisions
    const timestamp = Date.now();
    const sanitized = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `uploads/${timestamp}-${sanitized}`;

    const result = await generatePresignedUploadUrl({ key, contentType });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Upload URL generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate upload URL" },
      { status: 500 }
    );
  }
}
