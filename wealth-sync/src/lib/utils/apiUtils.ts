import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { NextResponse } from "next/server";

// Rate limiting configuration
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 30;
const requestLog = new Map<string, number[]>();

/**
 * Delay utility for retry mechanisms
 */
export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Check if a user is rate limited
 */
export function isRateLimited(userId: string): boolean {
  const now = Date.now();
  const userRequests = requestLog.get(userId) ?? [];
  const recentRequests = userRequests.filter((time) => time > now - RATE_LIMIT_WINDOW);

  if (recentRequests.length >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  requestLog.set(userId, [...recentRequests, now]);
  return false;
}

/**
 * Fetch with exponential backoff retry for rate-limited APIs
 */
export async function fetchWithRetry(
  url: string,
  options: RequestInit,
  maxRetries = 3,
): Promise<Response> {
  let retries = 0;
  while (retries < maxRetries) {
    try {
      const response = await fetch(url, options);

      if (response.status === 429) {
        const waitTime = Math.min(1000 * Math.pow(2, retries), 10000);
        await delay(waitTime);
        retries++;
        continue;
      }

      return response;
    } catch (error) {
      if (retries === maxRetries - 1) throw error;
      retries++;
      const waitTime = Math.min(1000 * Math.pow(2, retries), 10000);
      await delay(waitTime);
    }
  }
  throw new Error("Max retries reached");
}

/**
 * Standard unauthorized response
 */
export function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

/**
 * Standard rate limit exceeded response
 */
export function rateLimitResponse() {
  return NextResponse.json(
    { error: "Rate limit exceeded. Please try again later." },
    { status: 429 },
  );
}

/**
 * Standard error response
 */
export function errorResponse(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Get authenticated session or return unauthorized response
 */
export async function getAuthenticatedSession() {
  const session = await auth();
  if (!session?.user) {
    return { session: null, error: unauthorizedResponse() };
  }
  return { session, error: null };
}

/**
 * Get platform connection for a user
 */
export async function getPlatformConnection(userId: string, platformId: string) {
  return db.platformConnection.findFirst({
    where: {
      userId,
      platformId,
    },
  });
}

/**
 * Create or update a platform connection
 */
export async function upsertPlatformConnection(
  userId: string,
  platformId: string,
  apiKey: string,
) {
  return db.platformConnection.upsert({
    where: {
      userId_platformId: {
        userId,
        platformId,
      },
    },
    update: {
      apiKey,
      isConnected: true,
      updatedAt: new Date(),
    },
    create: {
      userId,
      platformId,
      apiKey,
      isConnected: true,
    },
  });
}

