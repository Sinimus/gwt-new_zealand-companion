import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { usePlayerCount } from './usePlayerCount';

function PlayerCountProbe() {
  const [count] = usePlayerCount();
  return <span>{count}</span>;
}

function renderedCount(path: string): string {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <PlayerCountProbe />
    </MemoryRouter>,
  );
}

describe('usePlayerCount read side', () => {
  it.each(['1', '2', '3', '4'])('reads %s players from the query string', (players) => {
    expect(renderedCount(`/?players=${players}`)).toBe(`<span>${players}</span>`);
  });

  it.each([
    ['no query', '/'],
    ['missing value', '/?players='],
    ['zero', '/?players=0'],
    ['out of range', '/?players=5'],
    ['not a number', '/?players=abc'],
  ])('defaults to 4 for %s', (_label, path) => {
    expect(renderedCount(path)).toBe('<span>4</span>');
  });
});
