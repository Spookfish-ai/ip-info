## About

Tells a phone number input which country to preselect. Any request, on any
path, returns the caller's country:

```json
{ "country_code": "GB" }
```

When the country is unknown (local development, an IP Vercel cannot place) the
answer is `{}` and the caller uses its own default.

It is one dependency-free Vercel Function (`api/index.js`). Vercel's edge
geolocates the client IP and passes the country in the `x-vercel-ip-country`
request header, so there is no lookup and nothing to install or build.

Responses allow any origin. The body depends only on the country, so Vercel's
CDN caches one copy per country (`Vary: X-Vercel-IP-Country`) for a day and
answers most requests from the region nearest the caller without running the
function. Browsers keep the answer for an hour; other shared caches are told
not to (`s-maxage=0`), since they cannot tell countries apart. `.vercelignore`
uploads only the files the deployment runs.

## Development

```bash
npm test                                         # Node's built-in test runner
vercel dev                                       # serve it locally
curl -H 'x-vercel-ip-country: GB' localhost:3000 # pretend to be in the UK
```
