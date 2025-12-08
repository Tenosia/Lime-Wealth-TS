import { useState, useEffect, useCallback, useRef } from "react";
import {
  type Trading212Service,
  type Trading212Position,
} from "@/lib/services/trading212Service";
import { type BinanceService } from "@/lib/services/binanceService";
import type { Trading212AccountData } from "@/app/api/platforms/trading212/account/res.interface";
import {
  type BinanceAccountData,
  type BinancePosition,
} from "@/lib/constants/binanceAccounData.interface";

type PortfolioData = Trading212Position[] | BinancePosition[];
type AccountData = Trading212AccountData | BinanceAccountData;

interface UseFetchPortfolioDataReturn {
  portfolio: PortfolioData;
  accountData: AccountData | null;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refreshData: () => Promise<void>;
}

/**
 * Hook to fetch portfolio data for a specific platform using the provided service.
 * Optimized with proper cleanup and memoization.
 */
export function useFetchPortfolioData(
  service: Trading212Service | BinanceService | null,
  refreshInterval = 30000,
): UseFetchPortfolioDataReturn {
  const [portfolio, setPortfolio] = useState<PortfolioData>([]);
  const [accountData, setAccountData] = useState<AccountData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Use ref to track if component is mounted
  const isMountedRef = useRef(true);

  const fetchData = useCallback(async () => {
    if (!service) {
      setError("No service provided");
      setLoading(false);
      return;
    }

    try {
      // Fetch data in parallel for better performance
      const [accountInfo, portfolioData] = await Promise.all([
        service.getAccountInfo(),
        service.getPortfolio(),
      ]);

      // Only update state if component is still mounted
      if (isMountedRef.current) {
        setAccountData(accountInfo);
        setPortfolio(portfolioData);
        setLastUpdated(new Date());
        setError(null);
      }
    } catch (err) {
      if (isMountedRef.current) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch portfolio data";
        setError(errorMessage);
        console.error("Portfolio fetch error:", err);
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [service]);

  // Handle mount/unmount
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Initial fetch
  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  // Set up periodic refresh with cleanup
  useEffect(() => {
    if (!refreshInterval || refreshInterval <= 0) return;

    const intervalId = setInterval(() => {
      void fetchData();
    }, refreshInterval);

    return () => clearInterval(intervalId);
  }, [fetchData, refreshInterval]);

  return {
    portfolio,
    accountData,
    loading,
    error,
    lastUpdated,
    refreshData: fetchData,
  };
}
