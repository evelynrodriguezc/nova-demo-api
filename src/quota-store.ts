import type { Bucket } from './limiter'

/** Per-tenant limits. Tenants without an entry get the default plan. */
export interface Quota { capacity: number; perSecond: number }

const DEFAULT: Quota = { capacity: 60, perSecond: 1 }
const MAX_TENANTS = 10_000

export class QuotaStore {
  private quotas = new Map<string, Quota>()
  private buckets = new Map<string, Bucket>()

  set(tenant: string, quota: Quota): void {
    if (!this.quotas.has(tenant) && this.quotas.size >= MAX_TENANTS) throw new Error('too many tenants')
    this.quotas.set(tenant, quota)
  }

  quota(tenant: string): Quota {
    return this.quotas.get(tenant) ?? DEFAULT
  }

  bucket(tenant: string, now = Date.now()): Bucket {
    let b = this.buckets.get(tenant)
    if (!b) {
      b = { tokens: this.quota(tenant).capacity, updatedAt: now }
      this.buckets.set(tenant, b)
    }
    return b
  }
}
