import { RateLimiterMemory } from "rate-limiter-flexible";

export const clickLimiter = new RateLimiterMemory({
  points: 20,   // max 20 requests
  duration: 10 // per 10 sec
});
