import { NextResponse } from "next/server";
import crypto from "crypto";
import {
  getAuthenticatedSession,
  getPlatformConnection,
  errorResponse,
} from "@/lib/utils/apiUtils";

const BINANCE_API_BASE = "https://api.binance.com/api/v3";

export async function GET() {
  try {
    const { session, error } = await getAuthenticatedSession();
    if (error) return error;

    const connection = await getPlatformConnection(session!.user.id, "binance");

    if (!connection?.apiKey) {
      return errorResponse("Binance not connected", 400);
    }

    // Split the combined key to get the actual API key and secret
    const [actualApiKey, apiSecret] = connection.apiKey.split(":");

    if (!apiSecret) {
      return errorResponse("API secret is missing", 400);
    }

    // Create signature for Binance API
    const timestamp = Date.now();
    const queryString = `timestamp=${timestamp}`;
    const signature = crypto
      .createHmac("sha256", apiSecret)
      .update(queryString)
      .digest("hex");

    const response = await fetch(
      `${BINANCE_API_BASE}/account?${queryString}&signature=${signature}`,
      {
        headers: {
          "X-MBX-APIKEY": actualApiKey!,
        },
      },
    );

    if (!response.ok) {
      console.error("Binance API error:", {
        status: response.status,
        statusText: response.statusText,
      });
      return errorResponse(`Binance API error: ${response.statusText}`, response.status);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching Binance account:", error);
    return errorResponse("Failed to fetch account data");
  }
}
