// @ts-check
// Tells a phone number input which country to preselect.
//
// Vercel's edge geolocates the client IP and passes the ISO 3166-1 alpha-2
// country in the x-vercel-ip-country request header, so no lookup is needed:
// https://vercel.com/docs/headers/request-headers#x-vercel-ip-country
//
// When Vercel has no country (local development, an IP it cannot place) the
// answer is {}; every caller already falls back to its own default.

const HEADERS = {
  'Access-Control-Allow-Origin': '*',
  // Lets a preflight through when a caller's HTTP client adds its own headers
  // (the wildcard does not cover Authorization).
  'Access-Control-Allow-Headers': '*, Authorization',
  // The body depends only on the country, so Vercel's CDN keeps one copy per
  // country in each region and answers from there without running this
  // function: https://vercel.com/docs/caching/cdn-cache#vary-header
  // Removing Vary would serve one country to everyone.
  Vary: 'X-Vercel-IP-Country',
  'Vercel-CDN-Cache-Control': 'max-age=86400',
  // Vercel forwards this unchanged. Browsers keep the answer for an hour; any
  // other shared cache must not, since it never sees the country header.
  'Cache-Control': 'max-age=3600, s-maxage=0',
}

export default {
  /** @param {Request} request */
  fetch(request) {
    const country = request.headers.get('x-vercel-ip-country')
    const body = country && /^[A-Z]{2}$/.test(country) ? { country_code: country } : {}
    return Response.json(body, { headers: HEADERS })
  },
}
