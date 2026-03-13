import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // Verify the request is from Vercel Cron
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // ---- Replace with your actual cron job logic ----
    // Examples:
    // - Clean up expired sessions
    // - Send scheduled emails
    // - Archive old records
    // - Generate daily reports
    console.log("Daily cleanup cron job executed at", new Date().toISOString());

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cron job failed:", error);
    return NextResponse.json(
      { error: "Cron job failed" },
      { status: 500 }
    );
  }
}
