'use client';

import { useId, useRef, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';

// A volunteer's name in a filled slot on the public board. On a phone a long name is cut off with
// "…" so it stays on one line (RotaGrid's `cutLongNames`); tapping it shows the whole name in a small
// bubble above it. Only the name, which the board already shows, never contact details.
//
// The bubble is a native popover: it sits above the page rather than inside the grid, so the grid's
// sideways scroller can't clip it, and a tap anywhere else (or Escape) closes it with no code of
// ours. Where the browser can pin it to the name (CSS anchor positioning) it sits just above the
// name, flipping below when there is no room; elsewhere it shows in the middle of the screen.

// Only the name whose bubble is open carries this anchor name, so the one bubble on show finds it.
const ANCHORED = '[anchor-name:--rota-full-name]';
const BUBBLE =
  'max-w-[calc(100vw-2rem)] rounded-lg border-0 bg-neutral-900 px-3 py-1.5 text-center text-sm font-semibold text-white wrap-anywhere shadow-lg ' +
  '[position-anchor:--rota-full-name] [position-area:top] [position-try-fallbacks:flip-block] ' +
  'supports-[position-area:top]:inset-auto supports-[position-area:top]:m-0 supports-[position-area:top]:my-1.5';

export function RotaFullName({ name, className }: { name: string; className: string }) {
  const bubbleId = useId();
  const nameRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const button = nameRef.current;
    // A name that fits needs no bubble; cancelling the tap stops the button opening it.
    if (!open && button && button.scrollWidth <= button.clientWidth) {
      event.preventDefault();
    }
  }

  return (
    <>
      <button
        ref={nameRef}
        type="button"
        popoverTarget={bubbleId}
        onClick={handleClick}
        // A mouse user on a wide screen, where names are cut off too, can hover instead.
        title={name}
        className={`${className} ${open ? ANCHORED : ''}`}
      >
        {name}
      </button>
      <span
        id={bubbleId}
        popover="auto"
        // The name must be the anchor before the bubble is drawn, or it flashes in the wrong place.
        onBeforeToggle={(event) => {
          if (event.newState === 'open') {
            flushSync(() => setOpen(true));
          }
        }}
        onToggle={(event) => {
          if (event.newState === 'closed') {
            setOpen(false);
          }
        }}
        className={BUBBLE}
      >
        {name}
      </span>
    </>
  );
}
