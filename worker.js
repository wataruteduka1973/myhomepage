const PAGES_ORIGIN = 'https://wataru-create.pages.dev'

export default {
  async fetch(request) {
    const { pathname, search } = new URL(request.url)
    if (pathname.startsWith('/api/')) return Response.json({ ok: false }, { status: 404, headers: { 'Cache-Control': 'no-store' } })
    // 301はブラウザに残り続け、移転先を変えられなくなるため使わない
    return new Response(null, { status: 302, headers: { Location: PAGES_ORIGIN + pathname + search, 'Cache-Control': 'no-store' } })
  },
}
