import { resolveWindowBounds, type Rect } from './window-bounds';

const MIN = { width: 1100, height: 655 };
// 1920x1080 primary with a 48 px taskbar, and a 2560x1440 monitor to its right.
const PRIMARY: Rect = { x: 0, y: 0, width: 1920, height: 1032 };
const SECOND: Rect = { x: 1920, y: 0, width: 2560, height: 1392 };

describe('resolveWindowBounds', () => {
	it('keeps a window that already sits inside a display', () => {
		const saved = { x: 200, y: 100, width: 1300, height: 800 };
		expect(
			resolveWindowBounds(saved, [PRIMARY, SECOND], PRIMARY, MIN)
		).toEqual(saved);
	});

	it('keeps a window on the secondary display', () => {
		const saved = { x: 2200, y: 150, width: 1400, height: 900 };
		expect(
			resolveWindowBounds(saved, [PRIMARY, SECOND], PRIMARY, MIN)
		).toEqual(saved);
	});

	it('pulls in the overhanging bounds a maximized window used to save', () => {
		const saved = { x: -8, y: -8, width: 1936, height: 1048 };
		expect(resolveWindowBounds(saved, [PRIMARY], PRIMARY, MIN)).toEqual(
			PRIMARY
		);
	});

	it('centers on the primary display when the saved monitor is gone', () => {
		const saved = { x: 2200, y: 150, width: 1400, height: 900 };
		expect(resolveWindowBounds(saved, [PRIMARY], PRIMARY, MIN)).toEqual({
			x: 260,
			y: 66,
			width: 1400,
			height: 900,
		});
	});

	it('shrinks a window saved on a larger display', () => {
		const saved = { x: 0, y: 0, width: 2560, height: 1392 };
		expect(resolveWindowBounds(saved, [PRIMARY], PRIMARY, MIN)).toEqual(
			PRIMARY
		);
	});

	it('slides a window back in when it hangs off the right and bottom', () => {
		const saved = { x: 1000, y: 600, width: 1300, height: 800 };
		expect(resolveWindowBounds(saved, [PRIMARY], PRIMARY, MIN)).toEqual({
			x: 620,
			y: 232,
			width: 1300,
			height: 800,
		});
	});

	it('respects displays with a negative origin', () => {
		const left: Rect = { x: -1920, y: 0, width: 1920, height: 1032 };
		const saved = { x: -1800, y: 50, width: 1200, height: 700 };
		expect(resolveWindowBounds(saved, [left, PRIMARY], PRIMARY, MIN)).toEqual(
			saved
		);
	});

	it('raises an undersized window to the minimum size', () => {
		const saved = { x: 100, y: 100, width: 400, height: 300 };
		expect(resolveWindowBounds(saved, [PRIMARY], PRIMARY, MIN)).toEqual({
			x: 100,
			y: 100,
			...MIN,
		});
	});

	it('falls back to a centered minimum window for junk values', () => {
		const saved = { x: NaN, y: 0, width: 0, height: -5 };
		expect(resolveWindowBounds(saved, [PRIMARY], PRIMARY, MIN)).toEqual({
			x: 410,
			y: 189,
			...MIN,
		});
	});
});
