# Privacy notice for the AKS Download Manager browser extension

AKS Technologies • Windows companion and browser extension • 20 December 2026

ADM sends download requests to the desktop application on your computer using Native Messaging. Requests contain the selected URL, an optional filename and a random request identifier for retry handling. URLs can contain private access tokens. Treat download history and backups as sensitive.

The popup reads the active URL and can list direct media URLs from that page. A page script examines links, images and media to display the download control. The companion finds these links locally. Choosing to check quality and size sends the selected URL to ADM, which contacts the source to request metadata. When automatic capture is enabled, eligible HTTP and HTTPS downloads are forwarded to ADM. Capture is enabled by default. Turn it off in the extension popup to keep downloads in the browser. Automatic capture skips private-window items flagged as incognito. The extension does not copy your browser cookies or passwords.

The extension stores the capture preference in browser-local storage. The Windows app saves normal download records on this PC, using Windows user protection. Private jobs still create files. Remove history entries in ADM and delete downloaded files separately. Remove the extension to stop browser integration.

Downloading contacts the requested source and any redirects, which may receive your IP address and request URL. No advertising, analytics or publisher-operated relay is used by the extension. Do not post personal links or tokens in support requests.

For privacy questions use the Issues tab in this repository without including personal information.
