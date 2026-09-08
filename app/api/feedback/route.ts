import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, message, name, email, projectId, honeypot } = body;

    // 1. Spam Prevention (Honeypot)
    if (honeypot) {
      // Silently drop spam submissions
      return NextResponse.json({ success: true });
    }

    // 2. Validation
    if (!message || message.trim() === "") {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    if (!type) {
      return NextResponse.json(
        { error: "Feedback type is required." },
        { status: 400 }
      );
    }

    // 3. V1 Simulation (Simulate network delay)
    await new Promise((resolve) => setTimeout(resolve, 800));

    // In V2, we would connect this to GitHub Issues, Notion, or Email:
    console.log("--- NEW FEEDBACK RECEIVED ---");
    console.log(`Type: ${type}`);
    console.log(`Project ID: ${projectId || "N/A"}`);
    console.log(`From: ${name || "Anonymous"} <${email || "No Email"}>`);
    console.log(`Message: ${message}`);
    console.log("-----------------------------");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Feedback submission error:", error);
    return NextResponse.json(
      { error: "Failed to process feedback." },
      { status: 500 }
    );
  }
}
