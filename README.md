<p align="center">
  <img src="logo.svg" alt="SuperNova logo" width="96">
</p>

<h1 align="center">SuperNova Browser</h1>

<p align="center">
  An independent Chromium-based browser with a purple glass interface, compact navigation, and animated browsing.
</p>

<p align="center">
  <a href="https://github.com/japsaini0/SuperNova/releases/download/v1.0.1/SuperNova-Setup-1.0.1-win-x64.exe"><strong>Download SuperNova for Windows</strong></a>
  &nbsp;·&nbsp;
  <a href="https://novasuper.vercel.app">Website</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/japsaini0/SuperNova/releases">Releases</a>
</p>

<p align="center">v1.0.1 · Windows x64 · Chromium 159.0.8154.59</p>

## Meet SuperNova

SuperNova combines the Chromium browsing engine with a space-inspired interface. A central search field, purple glass controls, and compact tabs create a cohesive look across the browser.

![SuperNova new-tab page with its purple search field and glass menu](screenshots/new-tab.png)

*Browser development screenshot showing the new-tab design. The menu layout has evolved since this capture.*

## A closer look

### Compact navigation

The tabs, navigation buttons, and address orb share the header. The orb displays the current site's icon and can expand to reveal the address.

![SuperNova tab bar, glass navigation and compact address orb](screenshots/glass-toolbar.png)

### Separate browser profiles

Create separate profiles for work and personal browsing, or use Guest mode for temporary browsing.

![SuperNova profile chooser](screenshots/profiles.png)

*The profile chooser image is edited from a Windows browser screenshot, with generic names and avatars for privacy.*

## Features

| Feature | What it does |
| --- | --- |
| Glass interface | Purple glass styling, rounded tabs, and compact navigation controls. |
| Central search | Search or enter a URL from the new-tab page, with an animated transition into the toolbar. |
| Address orb | Compact site icon with an expandable address field. |
| Organized history | Browse visits grouped by day, search history, and remove unwanted entries. |
| Settings | Manage search, appearance, browsing preferences, and import options. |
| Singularity | Close Incognito windows together while leaving regular windows open. Unsaved private work may be lost. |
| Chrome import | Import local web bookmarks and selected preferences. Passwords use a separate CSV workflow. |
| Extensions | Discover and manage Chromium-compatible browser extensions. |
| Update notifications | Receive a notification when a new SuperNova release is available. |

## Download and install

The current release is available for 64-bit Windows PCs with Intel or AMD processors.

1. [Download SuperNova Setup v1.0.1](https://github.com/japsaini0/SuperNova/releases/download/v1.0.1/SuperNova-Setup-1.0.1-win-x64.exe).
2. Open the downloaded setup executable and follow its instructions.
3. Launch SuperNova from the Start menu.
4. Open Settings to personalize the browser and import supported browsing data.

The installer is currently unsigned. Download it from the official release link and verify its checksum. Do not bypass security warnings for unexpected or unverified files.

To calculate the downloaded installer's SHA-256 hash, run `Get-FileHash .\SuperNova-Setup-1.0.1-win-x64.exe -Algorithm SHA256` in PowerShell. Compare it with a checksum published through an official SuperNova release before relying on it.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl + T | Open a new tab |
| Ctrl + L | Edit the current address |
| Ctrl + Shift + A | Search tabs |
| Ctrl + Shift + N | Open an Incognito window |
| Ctrl + Shift + F8 | Singularity, when the default shortcut is enabled |
| Ctrl + H | View browsing history |
| Ctrl + J | Open downloads |

## Platform availability

| Platform | Status |
| --- | --- |
| Windows x64 | v1.0.1 |
| macOS | Future target |
| Linux | Future target |
| Android | Future target |

SuperNova is an early independent browser project. Compatibility, visual behavior, and performance can vary across systems. macOS, Linux, and Android releases are not available yet.

## Feedback and credits

- Website and interactive feature demos — [novasuper.vercel.app](https://novasuper.vercel.app)
- Releases — [GitHub Releases](https://github.com/japsaini0/SuperNova/releases)
- Feedback and bug reports — [GitHub Issues](https://github.com/japsaini0/SuperNova/issues)

Created by [Japjit Singh](https://github.com/japsaini0).

SuperNova is built on the [Chromium project](https://www.chromium.org/). The Chromium project and its third-party components retain their respective licenses and notices, which can be viewed in the browser at `chrome://credits`. SuperNova is an independent project and is not affiliated with Google.
