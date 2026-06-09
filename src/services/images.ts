import { PassThrough, Readable } from 'node:stream'
import type { Image } from '#models/image'
import type { Repository } from 'typeorm'
import { S3_BUCKET } from '#config/environment'
import { Upload } from '@aws-sdk/lib-storage'
import { createHash } from 'node:crypto'
import { s3Client } from '#config/storage'

export class ImagesService {
  constructor(private readonly repository: Repository<Image>) {}

  async upload(stream: ReadableStream, filename: string, mimeType: string) {
    const key = `${Date.now()}-${filename}`
    const hash = createHash('sha256')
    let size = 0

    const passthrough = new PassThrough()
    passthrough.on('data', (chunk) => {
      hash.update(chunk)
      size += chunk.length
    })

    const s3Upload = new Upload({
      client: s3Client,
      params: {
        Bucket: S3_BUCKET,
        Key: key,
        Body: passthrough,
        ContentType: mimeType,
      },
    })

    const nodeStream = Readable.from(stream)
    nodeStream.pipe(passthrough)

    const result = await s3Upload.done()
    const checksum = hash.digest('hex')

    const image = this.repository.create({
      checksum,
      filename,
      mimetype: mimeType,
      storageKey: key,
      url: result.Location,
      size,
    })

    return await this.repository.save(image)
  }
}
