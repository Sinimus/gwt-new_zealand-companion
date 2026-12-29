import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { MemoryRouter, StaticRouter } from 'react-router';
import App from './App';

function renderApp(path: string) {
  return renderToString(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

function internalHrefs(html: string): string[] {
  return [...html.matchAll(/<a[^>]*\shref="([^"]*)"/g)]
    .map((match) => match[1])
    .filter((href) => href.startsWith('/'));
}

describe('App dashboard links', () => {
  it('carries the search query to each module link', () => {
    expect(internalHrefs(renderApp('/?players=2'))).toEqual([
      '/',
      '/setup?players=2',
      '/codex?players=2',
      '/tools?players=2',
      '/scoring?players=2',
    ]);
  });

  it('renders the module links without a query string when there is no search', () => {
    const hrefs = internalHrefs(renderApp('/'));

    expect(hrefs).toEqual(['/', '/setup', '/codex', '/tools', '/scoring']);
    expect(hrefs.some((href) => href.includes('?'))).toBe(false);
  });
});

describe('App unknown path', () => {
  it('renders the layout without the dashboard and without the Suspense fallback', () => {
    const html = renderApp('/nope');

    expect(html).toContain('>Dashboard</span>');
    expect(html).toContain('© 2026 Sinimus');
    expect(html).not.toContain('Great Western Trail: New Zealand');
    expect(html).not.toContain('Enter module');
    expect(html).not.toContain('role="status"');
  });

  it('mounts the catch-all Navigate only on unknown paths', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const hasNavigateWarning = () =>
      warn.mock.calls.some(
        ([message]) =>
          typeof message === 'string' &&
          message.includes('<Navigate> must not be used on the initial render in a <StaticRouter>'),
      );

    try {
      renderToStaticMarkup(
        <StaticRouter location="/nope">
          <App />
        </StaticRouter>,
      );
      expect(hasNavigateWarning()).toBe(true);

      warn.mockClear();
      renderToStaticMarkup(
        <StaticRouter location="/">
          <App />
        </StaticRouter>,
      );
      expect(hasNavigateWarning()).toBe(false);
    } finally {
      warn.mockRestore();
    }
  });
});
