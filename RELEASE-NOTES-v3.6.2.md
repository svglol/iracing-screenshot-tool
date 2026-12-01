# iRacing Screenshot Tool v3.6.2

The tool's window now opens where you left it, instead of slightly off
the screen.

## Fixes

### The window opened off the edge of the screen

If you closed the tool while its window was maximized, the next time it
opened the window sat a few pixels past the top and left of the screen,
with its bottom edge under the taskbar.

The tool now remembers that the window was maximized and opens it
maximized again. When you un-maximize it, it goes back to the size and
place it had before.

If this already happened to you, the first start after updating puts the
window back on the screen. It fills the screen but is not maximized that
one time.

### The window opened on a monitor that is no longer there

The tool used to reopen at its last position even when that monitor was
unplugged, or the screen resolution or scaling had changed. The window
could end up partly or completely out of view.

It now checks the monitors connected at start. The window is moved, and
made smaller if it has to be, so all of it is on one screen. If its old
monitor is gone, it opens in the middle of your main screen.

## Notes

- If you are on v3.4.0 or later, the tool offers this update itself. Click
  the update icon at the top of the window.
- Windows may say it "protected your PC" the first time you run the
  installer. Click More info, then Run anyway. The release isn't digitally
  signed yet. Signing is in progress.
- iRacing still needs to run in Windowed Borderless. In iRacing's Full
  Screen mode, captures still come out black.
- Neither iRacing nor this tool should run as administrator. Windows stops
  the two from working together when either one does.

## Get it

- Installer, which most people want: `iRacing-Screenshot-Tool-Setup-3.6.2.exe`
- Portable, runs without installing: `iRacing-Screenshot-Tool-3.6.2.exe`
