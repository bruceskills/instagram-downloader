export interface InstagramPostRequest {
  url: string
  timeout: number
}

export interface FetchRequest {
  postId: string
  timeout: number
}

export interface InstagramResponse {
  data: {
    postId: string
    xdt_shortcode_media: {
      id: string
      is_video: boolean
      shortcode: string
      thumbnail_src: string
      dimensions: { height: number; width: number }
      media_preview: string
      video_url: string
      video_view_count: number
      video_play_count: number
      title: string
      video_duration: number
    }
  }
}

export type ResponseFetch = {
  postId: string
  filename: string
  videoUrl: string
  width: string
  height: string
  thumbnail?: string
} | null
