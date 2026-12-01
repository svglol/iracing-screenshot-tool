// Where the main window goes on launch.
//
// The saved position is only a hint. Between two launches the monitor it was
// saved on can be unplugged, re-arranged, or switched to another resolution or
// scale, and builds up to v3.6.1 also saved the bounds of a *maximized* window,
// which on Windows overhang the screen by the invisible resize border
// (x/y = -8, 16 px too wide and tall). Restoring any of those verbatim opens the
// window clipped or entirely off-screen, so the saved rectangle is always fitted
// into the work area of a display that exists right now.
//
// Pure on purpose: main passes in the display work areas, the tests pass in
// made-up ones.

export interface Rect {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface Size {
	width: number;
	height: number;
}

function overlapArea(a: Rect, b: Rect): number {
	const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
	const h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
	return w > 0 && h > 0 ? w * h : 0;
}

function isUsable(r: Rect): boolean {
	return (
		Number.isFinite(r.x) &&
		Number.isFinite(r.y) &&
		Number.isFinite(r.width) &&
		Number.isFinite(r.height) &&
		r.width > 0 &&
		r.height > 0
	);
}

/**
 * Fit a saved window rectangle onto the displays currently attached.
 *
 * @param saved        what was stored on the last close
 * @param workAreas    work area of every attached display (taskbar excluded)
 * @param primaryArea  work area of the primary display, the fallback target
 * @param minSize      the window's minimum size
 */
export function resolveWindowBounds(
	saved: Rect,
	workAreas: Rect[],
	primaryArea: Rect,
	minSize: Size
): Rect {
	const usable = isUsable(saved);

	// The display holding most of the saved window; none means that monitor is
	// gone (or the stored values are junk), so the window goes to the primary.
	let target = primaryArea;
	let best = 0;
	if (usable) {
		for (const area of workAreas) {
			const overlap = overlapArea(saved, area);
			if (overlap > best) {
				best = overlap;
				target = area;
			}
		}
	}

	const wanted = usable ? saved : { ...saved, ...minSize };
	const width = Math.round(
		Math.min(Math.max(wanted.width, minSize.width), target.width)
	);
	const height = Math.round(
		Math.min(Math.max(wanted.height, minSize.height), target.height)
	);

	if (best === 0) {
		return {
			x: Math.round(target.x + (target.width - width) / 2),
			y: Math.round(target.y + (target.height - height) / 2),
			width,
			height,
		};
	}

	const clamp = (v: number, lo: number, hi: number) =>
		Math.round(Math.min(Math.max(v, lo), Math.max(lo, hi)));

	return {
		x: clamp(saved.x, target.x, target.x + target.width - width),
		y: clamp(saved.y, target.y, target.y + target.height - height),
		width,
		height,
	};
}
