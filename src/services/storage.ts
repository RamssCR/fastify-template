import {
  CopyObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
} from '@aws-sdk/client-s3'
import { PRESIGNED_URL_EXPIRATION_TIME } from '#utils/constants'
import { S3_BUCKET } from '#config/environment'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { s3Client } from '#config/storage'

/**
 * Updates a new file to the specified bucket.
 * @param buffer - The file metadata.
 * @param key - An identifier for the uploading file.
 * @param mimeType - The file's extension.
 * @returns The key and the file size in bytes.
 */
export const upload = async (
  buffer: ReadableStream,
  key: string,
  mimeType: string,
): Promise<string> => {
  await s3Client.send(
    new PutObjectCommand({
      Bucket: S3_BUCKET,
      Key: key,
      Body: buffer,
      ContentType: mimeType,
    }),
  )

  return key
}

/**
 * Removes a file from a bucket using its key ID.
 * @param key - The file's key.
 * @returns A promise that resolves when the file is deleted.
 */
export const remove = async (key: string): Promise<void> => {
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: S3_BUCKET,
      Key: key,
    }),
  )
}

/**
 * Gets a presigned URL for the file with a limited access time.
 * @param key - The file's key.
 * @param expiresIn - File's access time.
 * @returns The presigned URL with expiration time.
 */
export const getPresignedUrl = async (
  key: string,
  expiresIn = PRESIGNED_URL_EXPIRATION_TIME,
): Promise<string> => {
  const command = new GetObjectCommand({
    Bucket: S3_BUCKET,
    Key: key,
  })

  return getSignedUrl(s3Client, command, { expiresIn })
}

/**
 * Creates a new file with the same metadata using its source key
 * to the destination key. In other words, copies a file and gives
 * it a unique identifier.
 * @param sourceKey - The source file's key.
 * @param destinationKey - The destination file's key.
 * @returns A promise that resolves when the file is copied successfully.
 */
export const copy = async (
  sourceKey: string,
  destinationKey: string,
): Promise<void> => {
  await s3Client.send(
    new CopyObjectCommand({
      Bucket: S3_BUCKET,
      Key: destinationKey,
      CopySource: `${S3_BUCKET}/${sourceKey}`,
    }),
  )
}
