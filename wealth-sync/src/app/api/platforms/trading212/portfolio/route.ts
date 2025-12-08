import { NextResponse } from "next/server";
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
      `${TRADING212_API_BASE}/equity/portfolio`,
      { headers: { Authorization: connection.apiKey } },
    );

    if (!response.ok) {
      console.error("Trading212 API error:", {
        status: response.status,
        statusText: response.statusText,
      });
      return errorResponse(`Trading212 API error: ${response.statusText}`, response.status);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching Trading212 portfolio:", error);
    return errorResponse("Failed to fetch portfolio data");
  }
}
