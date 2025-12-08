import { NextResponse } from "next/server";
import {
  getAuthenticatedSession,
  upsertPlatformConnection,
  errorResponse,
} from "@/lib/utils/apiUtils";

const TRADING212_API_BASE = "https://live.trading212.com/api/v0";

async function verifyTrading212ApiKey(apiKey: string): Promise<boolean> {
  try {
    const response = await fetch(`${TRADING212_API_BASE}/equity/account/info`, {
      headers: {
        Authorization: apiKey,
      },
    });
    return response.ok;
  } catch (error) {
    console.error("Error verifying Trading212 API key:", error);
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const { session, error } = await getAuthenticatedSession();
    if (error) return error;

    const body = (await request.json()) as { apiKey?: string };
    const { apiKey } = body;

    if (!apiKey) {
      return errorResponse("API key is required", 400);
    }

    // Verify the API key with Trading212
    const isValid = await verifyTrading212ApiKey(apiKey);
    if (!isValid) {
      return errorResponse("Invalid API key", 400);
    }

    await upsertPlatformConnection(session!.user.id, "trading212", apiKey);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Trading212 connection error:", error);
    return errorResponse("Failed to connect to Trading212");
  }
}
