import type { Trading212AccountData } from "@/app/api/platforms/trading212/account/res.interface";
import { fetchWithRetry } from "../utils/apiUtils";

export interface Trading212Position {
  ticker: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  value: number;
  fxPpl: number;
  ppl: number;
  maxBuy: number;
  maxSell: number;
  pieQuantity: number;
  initialFillDate: string;
  pnlPercentage: number;
}

export class Trading212Service {
  constructor(private apiKey: string) {}

  private async fetchFromApi<T>(endpoint: string): Promise<T> {
    const response = await fetchWithRetry(
      `/api/platforms/trading212${endpoint}`,
      {
        headers: {
          Authorization: this.apiKey,
        },
      },
    );

    if (!response.ok) {
      const status = response.status;
      if (status === 403) {
        throw new Error(
          "API key unauthorized. Please reconnect your Trading212 account.",
        );
      } else if (status === 429) {
        throw new Error("Rate limit exceeded. Please try again later.");
      }
      throw new Error(`Trading212 API error: ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  }

  async getPortfolio(): Promise<Trading212Position[]> {
    return this.fetchFromApi<Trading212Position[]>("/portfolio");
  }

  async getAccountInfo(): Promise<Trading212AccountData> {
    return this.fetchFromApi<Trading212AccountData>("/account");
  }
}
