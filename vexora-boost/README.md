# VEXORA BOOST (Preview)

A cross-platform desktop system monitor and safe optimization companion.

## Current preview
- Live CPU load and RAM usage
- OS, CPU, core count, GPU model, battery status and uptime
- Opens supported operating-system power settings
- Electron security defaults: context isolation, sandbox, no renderer Node integration, restrictive CSP
- No automatic process killing, registry edits, driver changes, overclocking or hidden system modifications

## Requirements
- Node.js 20. Install dependencies from this folder:
  `npm install`
- Run locally:
  `npm start`

## Build installers
Build on each target operating system (or use a CI runner for that OS):
- Windows: `npm run dist:win` (NSIS installer and portable executable)
- macOS: `npm run dist:mac` (DMG)
- Linux: `npm run dist:linux` (AppImage and DEB)

The generated installers are written to `dist/`. Build artifacts are platform-specific. macOS signing/notarization is not configured in this preview.

## USB use
Copy the Windows portable executable or the appropriate installer to a USB drive. For Linux/macOS, build or download the matching package for that operating system. A Windows executable cannot run natively on macOS/Linux.

## Important limits
This is an early monitoring preview, not a magic FPS booster. It cannot add hardware performance. It currently does not measure in-game FPS, change CPU/GPU clocks, kill background processes, or apply aggressive one-click tweaks. Power settings are opened for the user to review and change. Further optimization features must be platform-specific, transparent, reversible and tested before being added.

## Privacy
Metrics are read locally and are not uploaded by this application.
