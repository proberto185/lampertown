// Lampertown.com: serves the static site from ./site.
// The only job of this script is to answer "Range" requests for videos,
// which Safari and iPhones need before they will play a video.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const range = request.headers.get('Range');
    if (res.status !== 200) return res;
    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    if (!range) return new Response(res.body, { status: 200, headers });
    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    const buf = await res.arrayBuffer();
    const size = buf.byteLength;
    if (!m || (m[1] === '' && m[2] === '')) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    let start, end;
    if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }
    else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    headers.delete('ETag');
    return new Response(buf.slice(start, end + 1), { status: 206, headers });
  }
};
