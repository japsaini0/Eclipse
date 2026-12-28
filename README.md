<p align="center">
  <img src="logo.svg" alt="Eclipse Aurora logo" width="80">
  <img src="logo-space.svg" alt="Eclipse Deep Space logo" width="80">
  <img src="logo-solar.svg" alt="Eclipse Solar Eclipse logo" width="80">
</p>

<h1 align="center">Eclipse Browser</h1>

<p align="center">An independent Chromium browser for Windows with customizable new tabs, built-in ad blocking, and a built-in feedback form.</p>

<p align="center">
  <a href="https://github.com/japsaini0/Eclipse/releases"><strong>Windows x64 releases</strong></a>
  &nbsp;·&nbsp;
  <a href="#send-feedback">Send feedback</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/japsaini0/Eclipse/issues">GitHub Issues</a>
</p>

## Choose your theme

Eclipse offers three themes. Each has its own logo and color, with matching tabs, menus, animations, and a new-tab scene.

| Theme | Logo | New tab |
| --- | --- | --- |
| Aurora | Mint green star and ribbons | Northern lights |
| Deep Space | Violet ringed planet | A planet in a purple star field |
| Solar Eclipse | Orange eclipse | A solar corona with a shortcut wheel on wide screens |

![Preview of the Eclipse theme picker showing all three scenes and logos](screenshots/theme-picker.png)

Choose a theme on your first new tab. To switch later, open **Customize → Atmosphere** on any new tab. You can also adjust brightness, show or hide quick links, and choose daily facts about physics or technology.

## Inside Eclipse

- **Search** from a new tab using the browser default, Google, Bing, DuckDuckGo, or Brave Search. With Google selected, you can switch AI Mode on or off.
- **Compact navigation** keeps your tabs and controls in one row. Hover over the address orb to see the URL or press **Ctrl + L** to edit it.
- **Ad blocking** filters known third-party ad requests. Allow ads temporarily in a tab or save a site exception.
- **Profiles** keep bookmarks, history, and settings separate. Choose your profile from the orbital picker when you launch Eclipse.
- **History** groups visits by day. Expand a date or search for a page.
- **Singularity** closes Incognito windows across profiles while leaving regular windows open. Save private work first.
- **Extensions** let you add and manage Chromium-compatible tools.

## Send feedback

Open the Eclipse menu and choose **Send feedback**. The built-in feedback form accepts **General feedback**, **Bug report**, and **Feature request**. Enter a title and description. Email is optional, and you can choose whether to include your browser version and operating system.

<details>
<summary>Preview the feedback form</summary>

![Eclipse feedback form in the Aurora theme](screenshots/feedback.png)

</details>

You can also report public issues on [GitHub](https://github.com/japsaini0/Eclipse/issues).

## Install on Windows

1. Open [Eclipse Releases](https://github.com/japsaini0/Eclipse/releases) and select the Windows x64 installer for your Intel or AMD PC.
2. Verify the download against the release checksum when one is provided. Open the installer and follow the prompts.
3. Launch Eclipse and choose your theme.
4. To bring over bookmarks and supported Chrome preferences, open **Settings → Essentials → Your profile & imports → Import browser data**. Passwords use a separate CSV import.

The installer is currently unsigned. Use the official release page and check the file before running it. To calculate its SHA-256 hash in PowerShell, run `Get-FileHash -Algorithm SHA256 -LiteralPath ".\installer.exe"` with the downloaded filename in place of `installer.exe`.

Eclipse currently targets 64-bit Windows. There are no macOS, Linux, or mobile releases.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl + T | Open a new tab |
| Ctrl + L | Edit the current address |
| Ctrl + Shift + A | Search tabs |
| Ctrl + Shift + N | Open an Incognito window |
| Ctrl + Shift + F8 | Run Singularity when its default shortcut is enabled |
| Ctrl + H | View browsing history |
| Ctrl + J | Open downloads |

## Website preview

Open [index.html](index.html) locally in a browser to try the three themes, preview the feedback form, and explore the interactive demos. The search preview runs entirely on the page.

## Credits

Created by [Japjit Singh](https://github.com/japsaini0) and built on [Chromium](https://www.chromium.org/). Eclipse is independent of Google. Chromium and its third-party components retain their respective licenses and notices. See `chrome://credits` in Eclipse.
