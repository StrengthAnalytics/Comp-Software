import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { RotaFullName } from '@/components/rota/rota-full-name';

afterEach(() => {
  cleanup();
});

describe('RotaFullName', () => {
  it('shows the name in a slot that opens a bubble holding the whole name', () => {
    render(<RotaFullName name="Christopher Pemberton-Hughes" className="block w-full truncate" />);
    const button = screen.getByRole('button', { name: 'Christopher Pemberton-Hughes' });
    expect(button.className).toContain('truncate');
    expect(button).toHaveAttribute('title', 'Christopher Pemberton-Hughes');

    const bubbleId = button.getAttribute('popovertarget');
    expect(bubbleId).toBeTruthy();
    const bubble = document.querySelector(`[id="${bubbleId ?? ''}"]`);
    expect(bubble).toHaveAttribute('popover', 'auto');
    expect(bubble).toHaveTextContent('Christopher Pemberton-Hughes');
    // Hidden unless open, so a browser without popovers never shows the name twice.
    expect(bubble?.className.split(' ')).toEqual(expect.arrayContaining(['hidden', 'open:block']));
  });
});
