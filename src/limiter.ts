/** Token bucket: `capacity` requests, refilled at `perSecond`. */
export interface Bucket { tokens: number; updatedAt: number }

export function take(bucket: Bucket, capacity: number, perSecond: number, now = Date.now()): boolean {
  const elapsed = (now - bucket.updatedAt) / 1000
  bucket.tokens = Math.min(capacity, bucket.tokens + elapsed * perSecond)
  bucket.updatedAt = now
  if (bucket.tokens < 1) return false
  bucket.tokens -= 1
  return true
}
