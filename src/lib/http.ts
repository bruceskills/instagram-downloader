import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'

const headers = {
  'X-FB-Friendly-Name': 'PolarisPostActionLoadPostQueryQuery',
  'X-CSRFToken': 'RVDUooU5MYsBbS1CNN3CzVAuEP8oHB52',
  'X-IG-App-ID': '1217981644879628',
  'X-FB-LSD': 'AVqbxe3J_YA',
  'X-ASBD-ID': '129477',
  'Sec-Fetch-Dest': 'empty',
  'Sec-Fetch-Mode': 'cors',
  'Sec-Fetch-Site': 'same-origin',
  'User-Agent':
    'Mozilla/5.0 (Linux; Android 11; SAMSUNG SM-G973U) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/14.2 Chrome/87.0.4280.141 Mobile Safari/537.36',
}

export function createClient(baseURL: string, timeout: number): AxiosInstance {
  const instance: AxiosInstance = axios.create({
    baseURL: baseURL,
    timeout: timeout,
  })

  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {

      if (config.method?.toUpperCase() === 'POST') {
        for (const [key, value] of Object.entries(headers)) {
          config.headers.set(key, value)
        }
      }

      return config
    },
    (error: AxiosError) => Promise.reject(error),
  )

  instance.interceptors.response.use(
    (response) => {
      return response
    },
    (error: AxiosError) => {
      console.error(`✗ ${error.response?.status} ${error.config?.url} — ${error.message}`)
      return Promise.reject(error)
    },
  )

  return instance
}
