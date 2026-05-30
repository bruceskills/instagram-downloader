import type { InstagramPostRequest, ResponseFetch } from '@/types'
import { fetchFromPage } from '@/lib/webpage'
import GraphqlService from '@/services/graphql.service'

export class InstagramService {
  public getPostId(params: InstagramPostRequest): string {
    const postRegex = /^https:\/\/(?:www\.)?instagram\.com\/p\/([a-zA-Z0-9_-]+)\/?/
    const reelRegex = /^https:\/\/(?:www\.)?instagram\.com\/reels?\/([a-zA-Z0-9_-]+)\/?/
    let postId

    if (!params.url) {
      throw new Error('Instagram URL was not provided')
    }

    const postCheck = postRegex.exec(params.url)
    if (postCheck) {
      postId = postCheck.at(-1)
    }

    const reelCheck = reelRegex.exec(params.url)
    if (reelCheck) {
      postId = reelCheck.at(-1)
    }

    if (!postId) {
      throw new Error('Instagram post/reel ID was not found')
    }

    return postId
  }

  public async fetchPostJson(params: InstagramPostRequest): Promise<NonNullable<ResponseFetch>> {
    const postId = this.getPostId(params)

    const request = {
      postId,
      timeout: params.timeout,
    }

    const pageJson = await fetchFromPage(request)

    if (pageJson) {
      return pageJson
    }

    const apiJson = await GraphqlService.fetchFromGraphQL(request)

    if (apiJson) {
      return apiJson
    }

    throw new Error(
      `Could not fetch video for post "${postId}": page scraping and GraphQL both failed`,
    )
  }
}
