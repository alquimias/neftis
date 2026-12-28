// @vitest-environment jsdom
/**
 * ReelCounter pinta cada carácter en su propia caja. Un espacio solo dentro de
 * una caja se colapsa a ancho cero y «5.04 años» se lee «5.04años».
 */
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { ReelCounter } from '#registry/default/reel-counter';

afterEach(cleanup);

describe('ReelCounter', () => {
  it('conserva los espacios del texto', () => {
    const { getByRole } = render(<ReelCounter text="5 años" />);
    const espacio = Array.from(getByRole('img').children).find((hijo) => hijo.textContent === ' ');
    expect(espacio?.classList.contains('whitespace-pre')).toBe(true);
  });
});
