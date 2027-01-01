// @vitest-environment jsdom
/**
 * DateTimeField: a local yyyy-mm-ddThh:mm string in and out, and half a value
 * stays on screen while the field reports "".
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { DateField, DateTimeField } from '#registry/blocks/form-fields';

afterEach(cleanup);

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;
window.matchMedia ??= ((query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList) as typeof window.matchMedia;

function Harness({ initial, onChange }: { initial: string; onChange: (v: string) => void }) {
  const [value, setValue] = useState(initial);
  return (
    <DateTimeField
      label="Event"
      locale="en-US"
      labels={{ time: 'Time' }}
      name="event"
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

function type(element: HTMLElement, text: string) {
  fireEvent.focus(element);
  fireEvent.change(element, { target: { value: text } });
  fireEvent.keyDown(element, { key: 'Enter' });
  fireEvent.blur(element);
}

const dateInput = () => screen.getByRole('combobox', { name: 'Event' }) as HTMLInputElement;
const timeInput = () => screen.getByRole('combobox', { name: 'Time' }) as HTMLInputElement;
const submitted = () => (document.querySelector('input[name="event"]') as HTMLInputElement).value;

describe('DateTimeField', () => {
  it('shows a stored value and keeps the date when the time changes', () => {
    const onChange = vi.fn();
    render(<Harness initial="2025-10-08T09:30" onChange={onChange} />);
    expect(dateInput().value).toContain('Oct 8, 2025');
    expect(timeInput().value).toContain('9:30');
    type(timeInput(), '14:05');
    expect(onChange).toHaveBeenLastCalledWith('2025-10-08T14:05');
  });

  it('reports "" until the time is set, without losing the date', () => {
    const onChange = vi.fn();
    render(<Harness initial="" onChange={onChange} />);
    type(dateInput(), '2025-10-08');
    expect(onChange).toHaveBeenLastCalledWith('');
    expect(dateInput().value).toContain('Oct 8, 2025');
    type(timeInput(), '9:30');
    expect(onChange).toHaveBeenLastCalledWith('2025-10-08T09:30');
    expect(submitted()).toBe('2025-10-08T09:30');
  });

  it('clears both halves at once', () => {
    const onChange = vi.fn();
    render(<Harness initial="2025-10-08T09:30" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onChange).toHaveBeenLastCalledWith('');
    expect(dateInput().value).toBe('');
    expect(timeInput().value).toBe('');
  });
});

describe('the language of the date fields', () => {
  it('is Spanish by default', () => {
    render(<DateTimeField label="Evento" value="" onChange={() => {}} />);
    const date = screen.getByRole('combobox', { name: 'Evento' }) as HTMLInputElement;
    expect(date.placeholder).toBe('Selecciona la fecha');
    expect(screen.getByRole('combobox', { name: 'Hora' })).toBeTruthy();
  });

  it('reads and writes the date as Spanish does', () => {
    const onChange = vi.fn();
    render(<DateField id="f" label="Fecha" value="2025-10-08" onChange={onChange} />);
    const date = screen.getByRole('combobox') as HTMLInputElement;
    expect(date.value).toContain('oct');
    expect(screen.getByRole('button', { name: 'Quitar la fecha' })).toBeTruthy();
    type(date, '11/4/2025');
    expect(onChange).toHaveBeenLastCalledWith('2025-04-11');
  });

  it('opens the calendar in Spanish, or in the language of the field', async () => {
    const { unmount } = render(
      <DateField id="f" label="Fecha" value="2025-10-08" onChange={() => {}} />,
    );
    fireEvent.click(screen.getByRole('combobox'));
    expect(await screen.findByText(/octubre/i)).toBeTruthy();
    unmount();
    render(
      <DateField id="f" label="Date" locale="en-US" value="2025-10-08" onChange={() => {}} />,
    );
    fireEvent.click(screen.getByRole('combobox'));
    expect(await screen.findByText(/^october/i)).toBeTruthy();
  });
});
