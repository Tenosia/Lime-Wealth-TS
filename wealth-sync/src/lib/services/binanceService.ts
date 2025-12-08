import type {
  BinanceAccountData,
  BinancePosition,
} from "../constants/binanceAccounData.interface";
import { fetchWithRetry } from "../utils/apiUtils";

export class BinanceService {
  constructor(private apiKey: string) {}

  private async fetchFromApi<T>(endpoint: string): Promise<T> {
    const response = await fetchWithRetry(`/api/platforms/binance${endpoint}`, {
      headers: {
        Authorization: this.apiKey,
      },
    });

    return response.json() as Promise<T>;
  }

  async getPortfolio(): Promise<BinancePosition[]> {
    const [accountData, pricesData] = await Promise.all([
      this.getAccountInfo(),
      this.getPrices(),
    ]);

    const nonZeroBalances = accountData.balances.filter(
      (balance) =>
        parseFloat(balance.free) > 0 || parseFloat(balance.locked) > 0,
    );

    return nonZeroBalances
      .map((balance) => {
        const asset = balance.asset;
        const quantity = parseFloat(balance.free) + parseFloat(balance.locked);
        const symbol = balance.asset.split("LD")[1] ?? balance.asset;
        const priceKey = `${symbol}USDT`;
        const price = pricesData[priceKey] ?? 0;
        const totalValue = quantity * price;

        return {
          symbol,
          asset,
          quantity,
          currentPrice: price,
          totalValue,
        };
      })
      .filter((position) => position.totalValue > 0)
      .sort((a, b) => b.totalValue - a.totalValue);
  }

  async getPrices(): Promise<Record<string, number>> {
    return this.fetchFromApi<Record<string, number>>("/prices");
  }

  async getAccountInfo(): Promise<BinanceAccountData> {
    return this.fetchFromApi<BinanceAccountData>("/account");
  }
}
