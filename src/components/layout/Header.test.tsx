import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import Header from './Header';

function renderHeader(path: string) {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  );
}

function headerLabel(html: string): string | undefined {
  return html.match(/<\/a><span[^>]*>([^<]*)<\/span>/)?.[1];
}

describe('Header screen label', () => {
  it.each([
    ['/', 'Dashboard'],
    ['/setup', 'Setup'],
    ['/codex', 'Codex'],
    ['/tools', 'Tools'],
    ['/scoring', 'Scoring'],
  ])('renders %s with the %s label', (path, label) => {
    expect(headerLabel(renderHeader(path))).toBe(label);
  });
});
