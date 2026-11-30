# Alliance Green Energy website

Static HTML site (no build step). Open `home.html` in a browser to preview, or run
`python3 -m http.server` in this folder and visit http://localhost:8000.

## How deployment works

Every push to `main` runs `.github/workflows/deploy.yml`, which uploads only the
changed files to Bluehost over FTPS. You can also run it by hand from the
**Actions** tab ("Deploy to Bluehost" → "Run workflow").

## One-time setup

1. **Create an FTP account in Bluehost.** cPanel → Files → FTP Accounts. Give it a
   strong password and point its directory at the site's web root (usually
   `public_html`, or `public_html/<subfolder>` for an add-on domain).
2. **Add the repository secrets in GitHub.** Repo → Settings → Secrets and
   variables → Actions → New repository secret:

   | Secret | Value |
   |---|---|
   | `FTP_SERVER` | Your FTP host, e.g. `ftp.yourdomain.com` or the server IP shown in cPanel |
   | `FTP_USERNAME` | The full FTP username, e.g. `deploy@yourdomain.com` |
   | `FTP_PASSWORD` | That account's password |
   | `FTP_SERVER_DIR` | Optional. Remote folder with a trailing slash. Defaults to `public_html/`. If the FTP account's home **is** the web root, set this to `./` |

3. Push to `main` (or run the workflow manually) and check the Actions log.

Never put passwords in this repository. They live only in GitHub Secrets.

The first deploy uploads everything and leaves a `.ftp-deploy-sync-state.json`
file on the server; later deploys use it to upload only what changed. Deleting
that file forces a full re-upload.

## Contact form

`contact.html` posts to `contact.php`, which emails each enquiry using Bluehost's
PHP mail. It is **not switched on yet**: open `contact.php`, set `$recipient` to the
inbox that should receive enquiries (and ideally `$from_address` to a mailbox on
the site's own domain), then commit and push. Until then visitors see a polite
"being set up" message and nothing is lost silently.

## English / Tagalog toggle

A bar at the top of every page switches languages. `lang-toggle.js` swaps page
text using the dictionary in `lang-tl.js` (English text → Tagalog). To correct a
translation, edit the right-hand value in `lang-tl.js`. When you add or change
English text on a page, add a matching line there, or that text stays in English.
The Tagalog is a draft and should be reviewed by a native speaker.
