import { S3Client, ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { unstable_cache } from "next/cache";

// Results are cached for 60 seconds (Next.js data cache, stored in R2 on Cloudflare), so pages render
// on request without asking R2 every time — and the build itself never needs the R2 keys.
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
const PUBLIC_URL = process.env.R2_PUBLIC_URL!;

export type R2Object = { Key?: string; Size?: number };

const listCached = unstable_cache(
  async (prefix: string | null): Promise<R2Object[]> => {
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
