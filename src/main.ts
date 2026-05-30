import dotenv from 'dotenv'

dotenv.config({
  quiet: true,
})

import path from 'node:path'
import type { ResponseFetch } from '@/types'
import { InstagramService } from '@/services/instagram.service'
import { downloadMp4 } from '@/lib/download'
import { parseCliArgs } from '@/lib/cli'

async function startDownloader(
  url: string,
  download: boolean = false,
): Promise<ResponseFetch> {
  const instagramService = new InstagramService()

  const params = {
    url,
    timeout: 15_000,
  }

  const response = await instagramService.fetchPostJson(params)

  if (download) {
    const output = path.resolve(response.filename)
    await downloadMp4(response.videoUrl, output)
  }

  return response
}

async function main(): Promise<void> {
  const { url, download } = parseCliArgs()
  const response = await startDownloader(url, download)
  console.log(JSON.stringify(response, null, 2))
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error)
  console.error(message)
  process.exit(1)
})
