import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { RotaFullName } from '@/components/rota/rota-full-name';

// jsdom lays nothing out, so say whether the name fits its slot.
function renderName(name: string, { fits }: { fits: boolean }) {
  render(<RotaFullName name={name} className="block w-full truncate" />);
  const button = screen.getByRole('button', { name });
  Object.defineProperty(button, 'clientWidth', { configurable: true, value: 80 });
  Object.defineProperty(button, 'scrollWidth', { configurable: true, value: fits ? 80 : 200 });
  return button;
}

afterEach(() => {
  cleanup();
});

describe('RotaFullName', () => {
  it('shows the name in a slot that opens a bubble holding the whole name', () => {
    const button = renderName('Christopher Pemberton-Hughes', { fits: false });
    const bubbleId = button.getAttribute('popovertarget');
    expect(bubbleId).toBeTruthy();
    const bubble = document.querySelector(`[id="${bubbleId ?? ''}"]`);
    expect(bubble).toHaveAttribute('popover', 'auto');
    expect(bubble).toHaveTextContent('Christopher Pemberton-Hughes');
    expect(button).toHaveAttribute('title', 'Christopher Pemberton-Hughes');
    expect(button.className).toContain('truncate');
  });

  it('opens the bubble when the name is cut off', () => {
    const button = renderName('Christopher Pemberton-Hughes', { fits: false });
    // fireEvent returns false when the tap was cancelled.
    expect(fireEvent.click(button)).toBe(true);
  });

  it('does nothing when the whole name already fits', () => {
    const button = renderName('Sam Li', { fits: true });
    expect(fireEvent.click(button)).toBe(false);
  });
});
