// @vitest-environment jsdom
/**
 * RadioGroup inside a <form>: a click on a row selects it and it stays
 * selected, in both flavors. In a form the Radix primitive renders a hidden
 * input and replays each change of `checked` as a click on it, for the row
 * that loses the selection too. That replay bubbled to the row, which picked
 * itself again, so the choice could not move from one row to the other.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { useState, type ComponentType } from 'react';
import * as radix from '#registry/radix/radio-group';
import * as base from '#registry/base/radio-group';

afterEach(cleanup);

// jsdom has no ResizeObserver; the Radix primitive measures the radio with one.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

type Flavor = typeof radix;

function makeForm({ RadioGroup, RadioItem }: Flavor, onChange: (value: string) => void): ComponentType {
  return function Form() {
    const [value, setValue] = useState('consultor');
    return (
      <form>
        <RadioGroup
          aria-label="Me registro como"
          value={value}
          onValueChange={(next) => {
            onChange(next);
            setValue(next);
          }}
        >
          <RadioItem index={0} value="consultor" label="Consultor" />
          <RadioItem index={1} value="empresa" label="Empresa" />
        </RadioGroup>
      </form>
    );
  };
}

describe.each([
  ['radix', radix],
  ['base', base as unknown as Flavor],
])('%s radio group in a form', (_name, flavor) => {
  it('moves the selection back and forth, reporting each change once', async () => {
    const onChange = vi.fn();
    const Form = makeForm(flavor, onChange);
    const view = render(<Form />);
    const consultor = view.getByRole('radio', { name: 'Consultor' });
    const empresa = view.getByRole('radio', { name: 'Empresa' });

    for (const [row, other] of [
      [empresa, consultor],
      [consultor, empresa],
      [empresa, consultor],
    ]) {
      await act(async () => {
        fireEvent.click(row);
      });
      expect(row.getAttribute('aria-checked')).toBe('true');
      expect(other.getAttribute('aria-checked')).toBe('false');
    }

    expect(onChange.mock.calls).toEqual([['empresa'], ['consultor'], ['empresa']]);
  });
});
