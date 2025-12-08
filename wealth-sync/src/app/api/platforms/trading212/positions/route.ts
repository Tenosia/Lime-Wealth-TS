import { NextResponse } from "next/server";
import {
  getAuthenticatedSession,
  getPlatformConnection,
  errorResponse,
} from "@/lib/utils/apiUtils";

const TRADING212_API_BASE = "https://live.trading212.com/api/v0";

export async function GET() {
  try {
    const { session, error } = await getAuthenticatedSession();
    if (error) return error;

    const connection = await getPlatformConnection(session!.user.id, "trading212");

    if (!connection?.apiKey) {
      return errorResponse("Trading212 not connected", 400);
    }

    const response = await fetch(`${TRADING212_API_BASE}/equity/positions`, {
      headers: {
        Authorization: connection.apiKey,
      },
    });

    if (!response.ok) {
      return errorResponse(`Trading212 API error: ${response.statusText}`, response.status);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching Trading212 positions:", error);
    return errorResponse("Failed to fetch positions data");
  }
}