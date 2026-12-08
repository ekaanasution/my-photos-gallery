# My Photos — Personal Google Drive PWA

Personal photo gallery using Google Drive as storage. The app uses the OAuth Client ID configured in config.js; no client secret is embedded.

## Deploy
1. Enable Google Drive API in Google Cloud.
2. Configure Google Auth Platform / OAuth consent screen and add your Google account as a test user while in Testing mode.
3. OAuth client type: Web application. Add the GitHub Pages origin https://ekaanasution.github.io to Authorized JavaScript origins.
4. Enable GitHub Pages from Settings → Pages → Deploy from a branch → main / root.
5. Open https://ekaanasution.github.io/my-photos-gallery/.

## Notes
- Uses broad Drive scope https://www.googleapis.com/auth/drive to list, upload and trash photos. Restrict OAuth test users to your own Google account.
- Access token is kept in page memory only.
- Exact duplicate detection groups files with the same Drive MD5 checksum.
- Delete moves a file to Drive Trash; it is not permanently erased.
- Drive content requires internet. The PWA shell can be cached for offline launch.
- Keep this repository under your control. Never add OAuth client secrets or access tokens.