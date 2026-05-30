import axios, { type AxiosError } from 'axios'

export const handleScraperError = (error: unknown) => {
  if (!axios.isAxiosError(error)) {
    console.error('Unexpected Error:', error)

    throw new Error('Something went wrong, please try again.')
  }

  console.error('Scraper error:', error.message)

  if (error.message.includes('status code 400')) {
    throw new Error('Bad Request')
  }

  if (error.message.includes('status code 404')) {
    throw new Error('This post is private or does not exist')
  }

  handleAxiosError(error)
}

export const handleAxiosError = (error: AxiosError): never => {
  if (error.response) {
    console.error('Axios Response Error:', {
      status: error.response.status,
      data: error.response.data,
      message: error.message,
    })

    throw new Error(error.message)
  }

  if (error.request) {
    console.error('Axios Request Error:', error.message)

    throw new Error('No response received from server.')
  }

  console.error('Axios Setup Error:', error.message)

  throw new Error('Something went wrong, please try again.')
}
