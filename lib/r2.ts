import { S3Client, ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { unstable_cache } from "next/cache";

// Results are cached for 60 seconds (Next.js data cache, stored in R2 on Cloudflare).
//
// Cloudflare builds the site from GitHub WITHOUT the R2 keys. During that build the photo lists are
// read from the live site's public, read-only endpoints instead (/api/site/media, /api/site/donation-settings),
// so the pages can still be pre-built with all their photos. If the live site can't be reached the build
// fails on purpose — it never ships pages without photos.
const CACHE_SECONDS = 60;

const r2 = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.R2_BUCKET_NAME!;
const HAS_KEYS = Boolean(process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY && process.env.R2_ENDPOINT);
const LIVE_SITE = "https://effortindia.org";

async function fromLiveSite<T>(path: string): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(`${LIVE_SITE}${path}`, { cache: "no-store" });
      if (res.ok) return (await res.json()) as T;
      lastError = new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastError = err;
    }
    await new Promise((r) => setTimeout(r, attempt * 1000));
  }
  throw new Error(`Build could not read ${path} from ${LIVE_SITE}: ${String(lastError)}`);
}
// Public photo address (not a secret — it is in every page). Default used by the keyless Cloudflare build.
const PUBLIC_URL = process.env.R2_PUBLIC_URL || "https://pub-3a2ecc74fc3b46b18016c7ea063fe834.r2.dev";

export type R2Object = { Key?: string; Size?: number };

const listCached = unstable_cache(
  async (prefix: string | null): Promise<R2Object[]> => {
    if (!HAS_KEYS) {
      // Build without keys: every caller lists a "website/<folder>/" prefix, which /api/site/media serves.
      const m = /^website\/(.+)\/$/.exec(prefix ?? "");
      if (!m) throw new Error(`Build cannot list R2 prefix "${prefix}" without keys`);
      const data = await fromLiveSite<{ images: { key: string; size: number }[] }>(`/api/site/media?prefix=${encodeURIComponent(m[1])}`);
      return data.images.map((i) => ({ Key: i.key, Size: i.size }));
    }
    const result = await r2.send(new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix ?? undefined }));
    return (result.Contents ?? []).map((o) => ({ Key: o.Key, Size: o.Size }));
  },
  ["r2-list"],
  { revalidate: CACHE_SECONDS },
);

export async function listR2Objects(prefix?: string): Promise<R2Object[]> {
  return listCached(prefix ?? null);
}

export function publicUrlFor(key: string) {
  return `${PUBLIC_URL}/${key}`;
}

// Reads a small text/JSON object from R2. Returns null if the key doesn't exist yet
// (e.g. settings that haven't been saved by an admin for the first time).
async function readR2Text(key: string): Promise<string | null> {
  if (!HAS_KEYS) {
    // Build without keys: the only text object the site reads is the donation settings JSON.
    if (!key.endsWith("donation-settings.json")) throw new Error(`Build cannot read R2 object "${key}" without keys`);
    return JSON.stringify(await fromLiveSite<unknown>("/api/site/donation-settings"));
  }
  try {
    const result = await r2.send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
    const body = await result.Body?.transformToString();
    return body ?? null;
  } catch (err: unknown) {
    const code = (err as { name?: string; $metadata?: { httpStatusCode?: number } })?.name;
    const status = (err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode;
    if (code === "NoSuchKey" || status === 404) return null;
    throw err;
  }
}

const textCached = unstable_cache(readR2Text, ["r2-text"], { revalidate: CACHE_SECONDS });

export async function getR2Text(key: string): Promise<string | null> {
  return textCached(key);
}
