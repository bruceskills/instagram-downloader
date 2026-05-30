import type { FetchRequest, InstagramResponse, ResponseFetch } from '@/types'
import querystring from 'querystring'
import { handleScraperError } from '@/utils/errors'
import { createClient } from '@/lib/http'
import { getRandomHeader } from '@/lib/headers'
import process from 'process'
import { getTimedFilename } from '@/lib/download'

export class GraphqlService {
  encodePostRequestData(shortcode: string) {
    const requestData = {
      av: '0',
      __d: 'www',
      __user: '0',
      __a: '1',
      __req: '3',
      __hs: '19624.HYP:instagram_web_pkg.2.1..0.0',
      dpr: '3',
      __ccg: 'UNKNOWN',
      __rev: '1008824440',
      __s: 'xf44ne:zhh75g:xr51e7',
      __hsi: '7282217488877343271',
      __dyn:
        '7xeUmwlEnwn8K2WnFw9-2i5U4e0yoW3q32360CEbo1nEhw2nVE4W0om78b87C0yE5ufz81s8hwGwQwoEcE7O2l0Fwqo31w9a9x-0z8-U2zxe2GewGwso88cobEaU2eUlwhEe87q7-0iK2S3qazo7u1xwIw8O321LwTwKG1pg661pwr86C1mwraCg',
      __csr:
        'gZ3yFmJkillQvV6ybimnG8AmhqujGbLADgjyEOWz49z9XDlAXBJpC7Wy-vQTSvUGWGh5u8KibG44dBiigrgjDxGjU0150Q0848azk48N09C02IR0go4SaR70r8owyg9pU0V23hwiA0LQczA48S0f-x-27o05NG0fkw',
      __comet_req: '7',
      lsd: 'AVqbxe3J_YA',
      jazoest: '2957',
      __spin_r: '1008824440',
      __spin_b: 'trunk',
      __spin_t: '1695523385',
      fb_api_caller_class: 'RelayModern',
      fb_api_req_friendly_name: 'PolarisPostActionLoadPostQueryQuery',
      variables: JSON.stringify({
        shortcode: shortcode,
        fetch_comment_count: 'null',
        fetch_related_profile_media_count: 'null',
        parent_comment_count: 'null',
        child_comment_count: 'null',
        fetch_like_count: 'null',
        fetch_tagged_user_count: 'null',
        fetch_preview_comment_count: 'null',
        has_threaded_comments: 'false',
        hoisted_comment_id: 'null',
        hoisted_reply_id: 'null',
      }),
      server_timestamps: 'true',
      doc_id: '10015901848480474',
    }
    return querystring.stringify(requestData)
  }

  formatGraphqlJson = (postJson: InstagramResponse): ResponseFetch => {
    const data = postJson.data.xdt_shortcode_media

    if (!data.is_video) {
      throw new Error('This post does not exist OR This post is not a video')
    }

    const filename = getTimedFilename(postJson.data.postId, 'mp4')
    const { width, height } = data.dimensions
    const videoUrl = data.video_url
    const thumbnail = data.thumbnail_src

    return {
      postId: postJson.data.postId,
      filename: filename,
      width: width.toString(),
      height: height.toString(),
      videoUrl: videoUrl,
      thumbnail,
    }
  }

  async fetchFromGraphQL(params: FetchRequest) {
    if (!params.postId) return null

    const API_URL = process.env.API_URL ?? 'https://www.instagram.com/api/'

    const encodedData = this.encodePostRequestData(params.postId)

    const config = {
      headers: getRandomHeader(),
    }

    let response

    const client = createClient(API_URL, params.timeout)

    try {
      response = await client.request<InstagramResponse>({
        url: 'graphql',
        method: 'POST',
        headers: config.headers,
        data: encodedData,
      })
    } catch (error) {
      handleScraperError(error)
      return null
    }

    if (response.statusText === 'error') {
      return null
    }

    const contentType = response.headers['content-type']

    if (contentType !== 'text/javascript; charset=utf-8') {
      return null
    }

    const responseJson = response.data
    if (!responseJson.data) {
      return null
    }

    responseJson.data.postId = params.postId

    return this.formatGraphqlJson(responseJson)
  }
}

export default new GraphqlService()
