import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";

const globalForS3 = globalThis;

function getS3Config() {
  const endpoint = process.env.S3_ENDPOINT;
  const region = process.env.S3_REGION || "eu-west-1";
  const bucket = process.env.S3_BUCKET || "hswebsol";
  const accessKeyId = process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  const publicBaseUrl = process.env.SUPABASE_STORAGE_PUBLIC_URL || "";

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    throw new Error("Supabase S3 storage environment variables are missing");
  }

  return { endpoint, region, bucket, accessKeyId, secretAccessKey, publicBaseUrl };
}

export function getS3Client() {
  if (!globalForS3.__hsS3Client) {
    const cfg = getS3Config();
    globalForS3.__hsS3Client = new S3Client({
      endpoint: cfg.endpoint,
      region: cfg.region,
      credentials: {
        accessKeyId: cfg.accessKeyId,
        secretAccessKey: cfg.secretAccessKey,
      },
      forcePathStyle: true,
    });
  }
  return globalForS3.__hsS3Client;
}

export function getPublicFileUrl(key) {
  const { publicBaseUrl } = getS3Config();
  const cleanKey = key.replace(/^\/+/, "");
  if (publicBaseUrl) {
    return `${publicBaseUrl.replace(/\/+$/, "")}/${cleanKey}`;
  }
  return cleanKey;
}

export async function uploadObject({ key, body, contentType }) {
  const { bucket } = getS3Config();
  const client = getS3Client();
  const cleanKey = key.replace(/^\/+/, "");

  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: cleanKey,
      Body: body,
      ContentType: contentType || "application/octet-stream",
    })
  );

  return {
    key: cleanKey,
    url: getPublicFileUrl(cleanKey),
  };
}

export async function deleteObject(key) {
  const { bucket } = getS3Config();
  const client = getS3Client();
  const cleanKey = key.replace(/^\/+/, "");

  await client.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: cleanKey,
    })
  );
}

export async function listObjects(prefix = "") {
  const { bucket } = getS3Config();
  const client = getS3Client();
  const response = await client.send(
    new ListObjectsV2Command({
      Bucket: bucket,
      Prefix: prefix,
    })
  );
  return response.Contents || [];
}
