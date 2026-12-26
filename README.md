<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/adm.svg#still">
  <img src="assets/adm.svg" width="100%" alt="AKS Download Manager by AKS Technologies · Download Smarter. Download Faster. · Free for life">
</picture>

<a href="https://github.com/abhishek027aks/AKS-Download-Manager/releases/download/v1.1.3/ADM_Setup.exe">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/download.svg?v=1.1.3#still">
  <img src="assets/download.svg?v=1.1.3" width="100%" alt="Download ADM 1.1.3 preview for Windows 10 and 11 x64 · 121.6 MiB">
</picture>
</a>

<p align="center">
  <a href="https://github.com/abhishek027aks/AKS-Download-Manager/releases/download/v1.1.3/ADM_Setup.exe"><strong>ADM_Setup.exe</strong></a> &nbsp; · &nbsp;
  <a href="https://github.com/abhishek027aks/AKS-Download-Manager/releases/tag/v1.1.3">Release notes</a> &nbsp; · &nbsp;
  <a href="https://github.com/abhishek027aks/AKS-Download-Manager/releases/download/v1.1.3/SHA256SUMS.txt">SHA-256</a> &nbsp; · &nbsp;
  <a href="https://abhishek027aks.github.io/AKS-Download-Manager/">Official website</a> &nbsp; &middot; &nbsp; <a href="#feature-guide">All features</a> &nbsp; · &nbsp;
  <a href="#browser-integration">Browsers</a> &nbsp; · &nbsp;
  <a href="https://github.com/abhishek027aks/AKS-Download-Manager/issues/new">Get help</a>
</p>

**AKS Download Manager** keeps your Windows downloads in one queue. Pause a large transfer, schedule a batch for later or save just the audio from a video. No ads, subscription or ADM account.

> **Windows 10 / 11 x64 · v1.1.3 preview · 26 December 2026**<br>
> Choose **ADM_Setup.exe**. GitHub's automatic ZIP and TAR archives contain the public project page. Windows may show **Unknown publisher** because the installer lacks an Authenticode certificate. [Verify the installer](#installation-and-updates) before running it.

![ADM 1.0.2 Midnight Blue dashboard showing a PDF transfer, a paused video and a completed archive](assets/desktop.png)

<sub>ADM 1.0.2 running three local test transfers. Speeds depend on the connection and server.</sub>

## Start a download

1. Open **New Download** and paste a direct file link or supported video URL.
2. Choose **Auto** to keep a direct file in its original format. For supported media, choose an output and an available resolution.
3. Follow progress in **Downloads**. Select a card to pause, resume, refresh an expired link or open the destination folder.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/sound.svg#still">
  <img src="assets/sound.svg" width="100%" alt="Media Converter · Extract audio as MP3, M4A, WAV or FLAC">
</picture>

## Music and video

| What you want | What to choose |
| --- | --- |
| Just the sound from a link | **New Download → MP3** or **M4A** |
| Music from a file on your PC | **Tools → Media Converter → Extract audio → MP3 → Save as** |
| Video with sound | Choose **MP4** and a maximum resolution when offered. Direct video files have a fixed source quality. |
| A shorter clip | Choose **Trim**, enter the start time and duration in seconds, then save a new file. |
| A smaller video or two clips joined together | Choose **Compress** or **Merge**. Merging needs compatible tracks and codecs. |

The local converter offers MP4, MKV, MP3, M4A, WAV and FLAC. It adds missing extensions, protects existing files and lets you cancel or open the output folder. Converting media can change its quality.

## Feature guide

Expand a section for controls, supported formats and current limits.

<details open>
<summary><strong>Downloads · Turbo Mode, recovery, queue and scheduling</strong></summary>

- **Transfer protocols** include HTTP, HTTPS, anonymous FTP and SFTP. SFTP needs an SSH key or agent and a trusted host entry.
- **Turbo Mode** splits eligible HTTP downloads across up to 32 connections. ADM chooses the part count by size and can reduce it on retry. Set up to 16 simultaneous downloads, a bandwidth limit, an HTTP or SOCKS5 proxy and an IPv4 network interface.
- **Recovery** saves partial progress for eligible transfers. Retry, resume after interruption, restart, cancel, replace an expired URL or supply compatible mirrors. A server that cannot validate the previous file may require a fresh download.
- **Queue** holds waiting jobs when all slots are busy. Change priority, schedule a local start time or paste one URL per line in **Batch Download**.
- **Duplicate handling** offers Download Again, Resume, Replace or Cancel where applicable. New copies keep numbered filenames. Save a default in Settings. Replacing a file requires confirmation.
- **File naming** uses available server and file information. Direct downloads support documents, images, audio, video, software, archives, disk images and other binary files. A file with an unknown type may still need a suitable Windows app.

</details>

<details>
<summary><strong>Web and media · Sites Grabber, playlists, subtitles and live streams</strong></summary>

- **Sites Grabber** collects links from a page for review before queueing. Clipboard monitoring can prompt you about copied URLs.
- **Video Grabber** offers quality selection, playlists and subtitles where the provider makes them available. Try supported YouTube, Vimeo or Dailymotion pages and direct HLS or DASH links.
- **Record direct stream to MKV** copies a permitted HTTP stream. Choose **Stop and save** to finalize the recording. Audio conversion and quality selection are separate operations.
- **Torrent Manager** accepts magnet links and torrent files. Select files, pause seeding or remove a task. Torrent tasks last for the current session. Media tools and torrents operate separately from the main transfer queue.

Use content you have permission to save. A player page, private cloud share or browser-only stream may have no exportable file. ADM does not copy browser logins or bypass DRM.

</details>

<details>
<summary><strong>Files · Search, organization, archives and verification</strong></summary>

- Search downloads and filter by status. Choose a download folder or organize files by extension.
- Open **File Manager** to preview supported images and text, check for duplicates or start a Windows Defender scan.
- **Missing file extension?** Select the file in File Manager and choose **Detect missing file extension**. Review the proposed name before confirming. If ADM cannot identify the format, it leaves the file unchanged.
- Supply a SHA-256 or SHA-512 digest with a transfer, or calculate a file hash after downloading.
- **Archive Extractor** uses a local 7-Zip installation for ZIP, RAR and 7z files. Install 7-Zip separately if needed.

</details>

<details>
<summary><strong>Automation · RSS, battery, gaming and power actions</strong></summary>

- Set extension-based rules for archive extraction, MP3 conversion or Defender scanning after a file transfer. **Plugins** imports compatible JSON rules.
- **RSS Downloader** imports feed enclosures. Smart Automation can check one subscribed feed every 15 minutes while ADM runs.
- **Battery saver** pauses engine transfers at 20% charge on battery. **Gaming mode** limits them to 512 KiB/s. **Silent mode** suppresses tray messages.
- Schedule shutdown, sleep or hibernation after the current queue. Choose **Disarm** to cancel the power action before completion.

</details>

<details>
<summary><strong>Privacy · Startup PIN, private downloads, backup and migration</strong></summary>

- Set a startup PIN. Windows account protection covers saved settings and job records. Private downloads skip history and still write the file to disk.
- **Settings → More → Back up history** creates a password-encrypted backup. Restore saved jobs and partial segments, check destination paths and resume. Transfer completed files separately.
- Review the [browser extension privacy notice](PRIVACY.md) for what passes between the extension and desktop.

</details>

<details>
<summary><strong>Desktop and remote · Themes, analytics, phone pairing and developer tools</strong></summary>

- Pick **Midnight Blue**, **Light** or **AMOLED**. English and partial Hindi localization are available. Use the system tray, floating status window, Notifications and Offline Help.
- **Network Analytics** displays a rolling one-minute graph, peak speed and data from the main engine's current history.
- **Mobile Remote** offers temporary HTTPS access on the same LAN. Scan the QR code, compare the certificate fingerprint and revoke access when done. Pairing depends on the phone, firewall and local network.
- The authenticated local API and command-line interface work with ADM running. Keep tokens, pairing codes and private links confidential.

</details>

## Browser integration

### Universal Media Detector

Open **Tools > Media Detector** and paste an authorized link. In the browser, play the video and click **Download with ADM** to choose quality or output. Drag the button to move it, or Alt-click for Auto. The companion popup also lists detected media links.

Choose MP3 or M4A for audio only, or MP4 for video. Available resolutions depend on the source. Size estimates refer to the source and can differ from the converted file. For protected titles, follow the provider's official offline options where available.

For SonyLIV and MX Player, open an individual title and choose **Check quality and size**. Availability varies by title. If a link redirects to Prime Video, ADM shows official viewing options. Netflix, Prime Video, JioHotstar and JioTV player pages offer guidance only.

Hover over the player controls to find the movable button near the top right. **Offline options** explains when a player offers no direct link. Detection depends on site permissions and the media the player exposes.

**Setup includes the browser companion. Browser store publication is pending.** Setup registers the Windows Native Messaging host. Each browser profile still needs an approved extension. After updating an unpacked companion, reload it in your browser and refresh open video tabs. Installing ADM alone cannot enable capture in a new browser.

| Browser tools | How they work |
| --- | --- |
| Detection and repair | Open **Browser Integration** to check standard installations of Chrome, Edge, Firefox, Brave, Opera, Opera GX and Vivaldi, and repair host registration. |
| Automatic capture | The companion can start ADM and send eligible downloads to the queue. The browser keeps the download if ADM does not accept it. Toggle capture in the popup. |
| Floating button | Move **Download with ADM** over supported media, choose an available format or quality, or use the link context menu and toolbar popup. |

Capture depends on browser permissions and the site. Full store installation and capture across all seven browsers are still being tested.

## Installation and updates

1. [Download ADM_Setup.exe](https://github.com/abhishek027aks/AKS-Download-Manager/releases/download/v1.1.3/ADM_Setup.exe). In PowerShell, open its folder and run `Get-FileHash .\ADM_Setup.exe -Algorithm SHA256`.
2. Compare the result to the [published checksum](https://github.com/abhishek027aks/AKS-Download-Manager/releases/download/v1.1.3/SHA256SUMS.txt). Stop if the values differ.
3. Pause any active transfers, exit ADM from the system tray and run the verified installer.

**Already using 1.0.1 or later?** Choose **Check for Updates** to get the latest signed release. Earlier builds require one manual installation. ADM checks GitHub on startup and every six hours while running. Choose **What's New**, **Remind Me Later** or **Update Now**. Automatic checks can be disabled in Settings.

The updater verifies signed release metadata and the installer hash before installation. **Settings → More → Roll Back ADM** uses the previous signed version when available. The signed manifest identifies the rollback version.

---

<p align="center">
  <strong>AKS Technologies</strong> &nbsp; · &nbsp; Lifetime free &nbsp; · &nbsp;
  <a href="https://github.com/abhishek027aks/AKS-Download-Manager/releases">Release history</a> &nbsp; · &nbsp;
  <a href="https://github.com/abhishek027aks/AKS-Download-Manager/issues/new">Report a problem</a>
</p>

When reporting a problem, include your ADM version, Windows version and steps to reproduce it. Remove private URLs, credentials and personal files first.
