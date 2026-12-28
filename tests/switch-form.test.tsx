// @vitest-environment jsdom
/**
 * Switch inside a <form>: a click on the row or on the track toggles it once,
 * in both flavors. In a form the Radix primitive renders a hidden input and
 * replays each change of `checked` as a click on it. That replay bubbled to
 * the row, which toggled again on every render until React stopped with
 * "Maximum update depth exceeded" and the page went blank.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { useState, type ComponentType } from 'react';
import * as radix from '#registry/radix/switch';
import * as base from '#registry/base/switch';

afterEach(cleanup);

// jsdom has no ResizeObserver; the Radix primitive measures the track with one.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

type Flavor = typeof radix;

function makeForm({ Switch }: Flavor): ComponentType {
  return function Form() {
    const [on, setOn] = useState(false);
    return (
      <form>
        <Switch label="Este documento vence" checked={on} onToggle={() => setOn((v) => !v)} />
      </form>
    );
  };
}

describe.each([
  ['radix', radix],
  ['base', base as unknown as Flavor],
])('%s switch in a form', (_name, flavor) => {
  it('toggles once per click on the label', async () => {
    const Form = makeForm(flavor);
    const view = render(<Form />);
    const label = view.getByText('Este documento vence');
    const control = view.getByRole('switch');

    await act(async () => {
      fireEvent.click(label);
    });
    expect(control.getAttribute('aria-checked')).toBe('true');

    await act(async () => {
      fireEvent.click(label);
    });
    expect(control.getAttribute('aria-checked')).toBe('false');
  });

  it('toggles once per click on the track', async () => {
    const Form = makeForm(flavor);
    const view = render(<Form />);
    const control = view.getByRole('switch');

    await act(async () => {
      fireEvent.click(control);
    });
    expect(control.getAttribute('aria-checked')).toBe('true');

    await act(async () => {
      fireEvent.click(control);
    });
    expect(control.getAttribute('aria-checked')).toBe('false');
  });
});
