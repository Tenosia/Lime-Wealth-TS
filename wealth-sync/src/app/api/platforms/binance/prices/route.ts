import { NextResponse } from "next/server";
import { getAuthenticatedSession, errorResponse } from "@/lib/utils/apiUtils";

const BINANCE_API_BASE = "https://api.binance.com/api/v3";

interface BinanceTickerPrice {
  symbol: string;
  price: string;
}

export async function GET() {
  try {
    const { error } = await getAuthenticatedSession();
    if (error) return error;

    // Get ticker prices from Binance (no authentication needed)
    const response = await fetch(`${BINANCE_API_BASE}/ticker/price`);

    if (!response.ok) {
      return errorResponse(`Binance API error: ${response.statusText}`, response.status);
    }

    const data = (await response.json()) as BinanceTickerPrice[];

    // Convert to price map
    const prices = data.reduce<Record<string, string>>((acc, item) => {
      acc[item.symbol] = item.price;
      return acc;
    }, {});

    return NextResponse.json(prices);
  } catch (error) {
    console.error("Error fetching Binance prices:", error);
    return errorResponse("Failed to fetch price data");
  }
}
