export interface CliOptions {
  url: string
  download: boolean
}

const USAGE = `Usage: instagram-downloader <url> [--download]

Options:
  --download, -d   Download the video file
  --help, -h       Show this help

Environment:
  INSTAGRAM_URL    Used when no URL argument is provided
`

export function printUsage(): void {
  console.log(USAGE.trim())
}

export function parseCliArgs(argv: string[] = process.argv.slice(2)): CliOptions {
  let url = process.env.INSTAGRAM_URL ?? ''
  let download = false

  for (const arg of argv) {
    if (arg === '--download' || arg === '-d') {
      download = true
    } else if (arg === '--help' || arg === '-h') {
      printUsage()
      process.exit(0)
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`)
    } else {
      url = arg
    }
  }

  if (!url) {
    printUsage()
    throw new Error('Instagram URL is required')
  }

  return { url, download }
}
