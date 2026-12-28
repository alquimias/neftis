// @vitest-environment jsdom
/**
 * Checkbox group inside a <form>: a click on a row toggles it once, in both
 * flavors. In a form the primitive renders a hidden input and replays each
 * change of `checked` as a click on it. With Radix that replay bubbles to the
 * row when the row (not the square) was clicked, so the row toggled again on
 * every render until React stopped with "Maximum update depth exceeded".
 */
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { useState, type ComponentType } from 'react';
import * as radix from '#registry/radix/checkbox-group';
import * as base from '#registry/base/checkbox-group';

afterEach(cleanup);

// jsdom has no ResizeObserver; the hover hook observes the rows with one.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

const labels = ['Casco', 'Guantes', 'Botas'];

type Flavor = typeof radix;

function makeForm({ CheckboxGroup, CheckboxItem }: Flavor): ComponentType {
  return function Form() {
    const [checked, setChecked] = useState<Set<number>>(new Set([0]));
    const toggle = (index: number) =>
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(index)) next.delete(index);
        else next.add(index);
        return next;
      });
    return (
      <form>
        <CheckboxGroup checkedIndices={checked}>
          {labels.map((label, index) => (
            <CheckboxItem
              key={label}
              label={label}
              index={index}
              checked={checked.has(index)}
              onToggle={() => toggle(index)}
            />
          ))}
        </CheckboxGroup>
      </form>
    );
  };
}

describe.each([
  ['radix', radix],
  ['base', base as unknown as Flavor],
])('%s checkbox group in a form', (_name, flavor) => {
  it('checks and unchecks a row with one click each', async () => {
    const Form = makeForm(flavor);
    const view = render(<Form />);
    const row = view.getByRole('checkbox', { name: 'Guantes' });

    await act(async () => {
      fireEvent.click(row);
    });
    expect(row.getAttribute('aria-checked')).toBe('true');

    await act(async () => {
      fireEvent.click(row);
    });
    expect(row.getAttribute('aria-checked')).toBe('false');
    expect(view.getByRole('checkbox', { name: 'Casco' }).getAttribute('aria-checked')).toBe('true');
  });
});
