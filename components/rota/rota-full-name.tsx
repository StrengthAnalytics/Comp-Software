'use client';

import { useId } from 'react';

// A volunteer's name in a filled slot on the public board. On a phone a long name is cut off with
// "…" so it stays on one line (RotaGrid's `cutLongNames`); tapping a name shows the whole of it in a
// small bubble above it. Only the name, which the board already shows, never contact details. Any
// name opens its bubble, cut off or not: whether a name is cut off can't be measured reliably (it may
// be clipped by less than a pixel, or fit once the phone is turned), and a name that always does the
// same thing when tapped is simpler for everyone, screen-reader users included.
//
// The bubble is a native popover: it sits above the page rather than inside the grid, so the grid's
// sideways scroller can't clip it, and a tap anywhere else (or Escape) closes it with no code of
// ours. Where the browser can pin it to the name (CSS anchor positioning) it sits just above the
// name, flipping below when there is no room; elsewhere it shows in the middle of the screen. In a
// browser too old for popovers (iOS before 17) it stays hidden rather than showing the name twice.

// Only the name whose bubble (its next sibling) is open carries the anchor name, so the one bubble
// on show finds it. CSS works this out in the same pass that draws the bubble, so it never flashes
// in the wrong place.
const ANCHORED_WHEN_OPEN = '[&:has(+:popover-open)]:[anchor-name:--rota-full-name]';
const BUBBLE =
  'hidden open:block max-w-[calc(100vw-2rem)] rounded-lg border-0 bg-neutral-900 px-3 py-1.5 text-center text-sm font-semibold text-white wrap-anywhere shadow-lg ' +
  '[position-anchor:--rota-full-name] [position-area:top] [position-try-fallbacks:flip-block] ' +
  'supports-[position-area:top]:inset-auto supports-[position-area:top]:m-0 supports-[position-area:top]:my-1.5';

export function RotaFullName({ name, className }: { name: string; className: string }) {
  const bubbleId = useId();
  return (
    <>
      <button
        type="button"
        popoverTarget={bubbleId}
        // A mouse user on a wide screen, where long names are cut off too, can also hover.
        title={name}
        className={`${className} ${ANCHORED_WHEN_OPEN}`}
      >
        {name}
      </button>
      <span id={bubbleId} popover="auto" className={BUBBLE}>
        {name}
      </span>
    </>
  );
}
