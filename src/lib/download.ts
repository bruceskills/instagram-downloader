import fs from 'fs'
import https from 'https'
import http from 'http'

export const getTimedFilename = (name: string, ext: string): string => {
  const timestamp = Math.floor(Date.now() / 1000)

  return `${name}-${timestamp}.${ext}`
}

export function downloadMp4(url: string, outputPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(outputPath)
    const client = url.startsWith('https') ? https : http

    client
      .get(url, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          file.close()
          return downloadMp4(response.headers.location!, outputPath).then(resolve).catch(reject)
        }

        if (response.statusCode !== 200) {
          reject(new Error(`Failed: HTTP ${response.statusCode}`))
          return
        }

        const total = parseInt(response.headers['content-length'] ?? '0', 10)
        let downloaded = 0

        response.on('data', (chunk: string) => {
          downloaded += chunk.length
          if (total) {
            const pct = ((downloaded / total) * 100).toFixed(1)
            process.stdout.write(`\rDownloading... ${pct}%`)
          }
        })

        response.pipe(file)

        response.on('end', () => {
          console.log('\n\nI have finished creating the file.')
        })

        file.on('finish', () => {
          file.close()
          console.log('\nDone:', outputPath)
          resolve()
        })
      })
      .on('error', (err: Error) => {
        fs.unlink(outputPath, () => {
          console.error('Error:', err.message)
        })
        reject(err)
      })
  })
}
