import { NextResponse } from "next/server";
import type { Trading212AccountData } from "./res.interface";
import {
  getAuthenticatedSession,
  getPlatformConnection,
  isRateLimited,
  rateLimitResponse,
  errorResponse,
  fetchWithRetry,
} from "@/lib/utils/apiUtils";

const TRADING212_API_BASE = "https://live.trading212.com/api/v0";

export async function GET() {
  try {
    const { session, error } = await getAuthenticatedSession();
    if (error) return error;

    if (isRateLimited(session!.user.id)) {
      return rateLimitResponse();
    }

    const connection = await getPlatformConnection(session!.user.id, "trading212");

    if (!connection?.apiKey) {
      return errorResponse("Trading212 not connected", 400);
    }

    const response = await fetchWithRetry(
      `${TRADING212_API_BASE}/equity/account/cash`,
      { headers: { Authorization: connection.apiKey } },
    );

    if (!response.ok) {
      console.error("Trading212 API error:", {
        status: response.status,
        statusText: response.statusText,
      });
      return errorResponse(`Trading212 API error: ${response.statusText}`, response.status);
    }

    const data = (await response.json()) as Trading212AccountData;
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching Trading212 account:", error);
    return errorResponse("Failed to fetch account data");
  }
}
