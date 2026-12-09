const baseUrl = typeof import.meta.env === 'undefined' ? '/' : import.meta.env.BASE_URL

export function assetUrl(path) {
  return `${baseUrl}${String(path).replace(/^\/+/, '')}`
}
