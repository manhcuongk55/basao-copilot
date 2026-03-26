import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, agent, userId } = await req.json();

    // In a real scenario, verify JWT/Session here
    console.log(`Gateway routing request [${message.substring(0, 20)}...] from user ${userId} to agent ${agent}`);

    // Simulate Agent processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    let response = "";
    switch (agent) {
      case "lead":
        response = "Lead Intelligence Report: High conversion probability detected for this profile. Background: Verified property owner in District 1. Recommendation: Direct engagement via 'Truth-Centric' pitch.";
        break;
      case "crm":
        response = "CRM Update: Deal #429 status changed to 'Verification'. The '7 Layers of Truth' validation is 85% complete. Next step: Legal document review.";
        break;
      case "valuation":
        response = "Valuation Engine Result: Property at current address is estimated at 5.8B VND (+/- 3%). Market trend: Upward. Yield potential: 4.2%/annum.";
        break;
      default:
        response = "Basao Copilot is ready. How can I help?";
    }

    return NextResponse.json({
      role: "assistant",
      content: response,
      agent: agent,
    });
  } catch (error) {
    console.error("Gateway error:", error);
    return NextResponse.json({ error: "Gateway error" }, { status: 500 });
  }
}
