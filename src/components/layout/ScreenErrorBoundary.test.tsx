import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ScreenErrorBoundary from './ScreenErrorBoundary';

describe('ScreenErrorBoundary', () => {
  it('derives the error state from a failed screen', () => {
    expect(ScreenErrorBoundary.getDerivedStateFromError(new Error('x'))).toEqual({
      error: expect.any(Error),
    });
  });

  it('renders the reload fallback when the screen failed', () => {
    const boundary = new ScreenErrorBoundary({ children: <p>screen</p> });
    boundary.state = ScreenErrorBoundary.getDerivedStateFromError(new Error('x'));
    const html = renderToStaticMarkup(boundary.render());

    expect(html).toContain('This screen could not be opened');
    expect(html).toContain('>Reload</button>');
  });
});
