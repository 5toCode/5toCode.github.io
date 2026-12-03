// The support page as plain Markdown, at the address it has always had.
import body from '../../docs/strengthiq/support.md?raw';

export const GET = () =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
