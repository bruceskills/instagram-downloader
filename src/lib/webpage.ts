import type { FetchRequest, ResponseFetch } from '@/types'
import { handleScraperError } from '@/utils/errors'
import { getRandomHeader } from '@/lib/headers'
import { createClient } from '@/lib/http'
import { getTimedFilename } from '@/lib/download'

import type { CheerioAPI } from 'cheerio'
import * as cheerio from 'cheerio'
import process from 'process'

export const formatPageJson = (postHtml: CheerioAPI, params: FetchRequest): ResponseFetch => {
  const videoElement = postHtml("meta[property='og:video']")

  if (videoElement.length === 0) {
    return null
  }

  const videoUrl = videoElement.attr('content')
  if (!videoUrl) return null

  const width = postHtml("meta[property='og:video:width']").attr('content')
  const height = postHtml("meta[property='og:video:height']").attr('content')

  const filename = getTimedFilename(params.postId, 'mp4')

  return {
    postId: params.postId,
    filename: filename,
    width: width ?? '',
    height: height ?? '',
    videoUrl: videoUrl,
  }
}

export const fetchFromPage = async (params: FetchRequest) => {
  const config = {
    headers: getRandomHeader(),
  }

  let response

  const API_GRAPHQL_URL = process.env.API_GRAPHQL_URL ?? 'https://www.instagram.com/p/'

  const client = createClient(API_GRAPHQL_URL, params.timeout)

  try {
    response = await client.request({
      url: params.postId,
      method: 'GET',
      headers: config.headers,
    })
  } catch (error: unknown) {
    handleScraperError(error)
    return null
  }

  if (response.statusText === 'error') {
    return null
  }

  if (!response.data) {
    return null
  }

  const html = String(response.data)

  const postHtml: CheerioAPI = cheerio.load(html)

  const videoElement = postHtml("meta[property='og:video']")

  if (videoElement.length === 0) {
    return null
  }

  return formatPageJson(postHtml, params)
}
