import { NextResponse } from "next/server";

type EstimatePayload = {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  serviceNeeded?: string;
  description?: string;
};

export async function POST(request: Request) {
  let body: EstimatePayload;

  try {
    body = (await request.json()) as EstimatePayload;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { name, phone, email, city, serviceNeeded, description } = body;

  if (!name || !phone || !email || !city || !serviceNeeded) {
    return NextResponse.json(
      { success: false, error: "Missing required fields" },
      { status: 400 }
    );
  }

  // Stub for local/dev testing. Wire to email (Resend, etc.) before launch.
  console.log("[estimate form]", {
    name,
    phone,
    email,
    city,
    serviceNeeded,
    description: description || null,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}
