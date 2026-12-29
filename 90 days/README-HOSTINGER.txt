VIRASTAK LANDING PAGE — HOSTINGER UPLOAD

CONTENTS
- index.html: complete, self-contained landing page.

The page's images are embedded in the HTML, so no separate image folder or asset files are required.
The YouTube video is loaded from YouTube's embed player. An on-page link is included as a fallback to open the Short directly on YouTube.
The Google Fonts stylesheet is loaded remotely; the page will still render using fallback fonts if that service is unavailable.

UPLOAD TO HOSTINGER
1. Open Hostinger hPanel and go to Websites → Manage → File Manager.
2. Open the website's public_html directory.
3. If this is a new website, remove or rename the default placeholder index file so it does not take priority.
4. Upload index.html from this package directly into public_html.
5. Confirm the file is named exactly index.html (lowercase).
6. Visit your domain in a private/incognito browser window and test the page on desktop and mobile.

IF YOU UPLOAD THE ZIP
1. Upload virastak-hostinger-ready.zip into public_html.
2. Extract it.
3. Open the extracted virastak-hostinger folder and move index.html into public_html itself.
4. The final path must be public_html/index.html. Do not leave it only inside a subfolder.

VIDEO NOTE
The page embeds YouTube video ID e7Nq0zaf6x0 and also provides a direct YouTube Shorts link. The local HTML file cannot guarantee that YouTube will allow playback on the live domain; if YouTube or a hosting/security response blocks the iframe, the fallback link remains available. Test after publishing.

No database, PHP, build process, Node.js, or additional asset files are required for this static page.
