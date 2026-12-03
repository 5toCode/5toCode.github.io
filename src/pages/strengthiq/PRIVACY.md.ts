// The privacy policy as plain Markdown, at the address it has always had.
import body from '../../docs/strengthiq/privacy.md?raw';

export const GET = () =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
