import { NextResponse } from "next/server";
import { rsvpSchema } from "@/types/rsvp";

export async function GET() {
  const configured = Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim());
  return NextResponse.json({
    ok: true,
    configured,
    message: configured
      ? "RSVP endpoint is ready."
      : "GOOGLE_SHEETS_WEBHOOK_URL is not configured in .env.local.",
  });
}

export async function POST(request: Request) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "RSVP submission is not connected yet. Please configure GOOGLE_SHEETS_WEBHOOK_URL in .env.local.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...parsed.data,
        submittedAt: new Date().toISOString(),
      }),
      redirect: "follow",
      cache: "no-store",
    });

    const rawText = await response.text();
    let result: { ok?: boolean; message?: string } | null = null;

    try {
      result = JSON.parse(rawText) as { ok?: boolean; message?: string };
    } catch {
      result = null;
    }

    if (!response.ok || result?.ok !== true) {
      if (rawText.trim().startsWith("<")) {
        console.error(
          "[RSVP] Google Apps Script returned HTML instead of JSON. Make sure deployment is a Web App with 'Who has access: Anyone' and URL ends with /exec.",
        );
      }
      return NextResponse.json(
        {
          ok: false,
          message:
            result?.message ||
            "Could not save your RSVP right now. Please try again in a moment.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your RSVP has been recorded! See you at Viskal End Year Party!",
    });
  } catch (error) {
    console.error("[RSVP] Failed forwarding to Google Apps Script:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong while submitting your RSVP. Please try again.",
      },
      { status: 502 },
    );
  }
}
