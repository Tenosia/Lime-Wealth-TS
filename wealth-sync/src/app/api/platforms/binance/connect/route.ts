import { NextResponse } from "next/server";
import {
  getAuthenticatedSession,
  upsertPlatformConnection,
  errorResponse,
} from "@/lib/utils/apiUtils";

export async function POST(request: Request) {
  try {
    const { session, error } = await getAuthenticatedSession();
    if (error) return error;

    const body = (await request.json()) as { apiKey?: string; apiSecret?: string };
    const { apiKey, apiSecret } = body;

    if (!apiKey || !apiSecret) {
      return errorResponse("API key and secret are required", 400);
    }

    const combinedKey = `${apiKey}:${apiSecret}`;

    await upsertPlatformConnection(session!.user.id, "binance", combinedKey);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Binance connection error:", error);
    return errorResponse("Failed to connect to Binance");
  }
}
