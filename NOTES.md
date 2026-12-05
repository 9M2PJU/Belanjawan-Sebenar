# Project Notes

## Google OpenID multi-user setup (deferred)

Status: not enabled as of 2026-12-05. Current server uses password auth with one login account.

Goal: allow multiple people (for example, husband and wife) to log in with separate Google accounts and share a budget.

### Server details

- Public URL: `https://budget.hamradio.my`
- Docker host: `DietPi-Kerkut`
- Compose file: `/home/pju/actual-budget/docker-compose.yml`
- Data directory: `/home/pju/actual-budget/data`
- Pre-OpenID backup: `/home/pju/actual-budget/backups/data-before-openid-20261205-200820.tar.gz`
- Google redirect URI: `https://budget.hamradio.my/openid/callback`

### 1. Create the Google OAuth client

1. Open `https://console.cloud.google.com/projectcreate` and create a project, for example `Belanjawan Sebenar`.
2. Open `https://console.cloud.google.com/apis/credentials/consent`.
   - Choose **External** unless using Google Workspace.
   - App name: `Belanjawan Sebenar`.
   - Add a support email and developer contact.
   - Add scopes `openid`, `email`, `profile`.
   - If the app stays in **Testing**, add every Google account that will log in as a test user.
3. Open `https://console.cloud.google.com/apis/credentials`.
   - **Create credentials** > **OAuth client ID** > **Web application**.
   - Name: `Belanjawan Sebenar`.
   - Authorized JavaScript origin: `https://budget.hamradio.my`.
   - Authorized redirect URI: `https://budget.hamradio.my/openid/callback`.
4. Copy the **Client ID** and **Client secret**.

### 2. Enable OpenID in the app

Do this in a desktop browser, not the installed PWA.

1. Sign in with the current password.
2. Go to **Settings > General > Security > Authentication method > Start using OpenID**.
3. Choose **Google Accounts**.
4. Paste the Client ID and Client secret.
5. Confirm the server hostname is `https://budget.hamradio.my`.
6. Save. All sessions are closed and API keys are revoked.
7. Click **Sign in with OpenID** and log in with the first Google account.

The first Google account becomes the server owner/admin and inherits the existing budget files. The server password is disabled once OpenID is active.

### 3. Add another user and share a budget

1. Open the server menu > **User Directory**.
2. **Add new user**.
   - Username: the person's exact Google email address.
   - Role: **Basic**.
3. Open the budget.
4. Open the server menu > **User Access Management**.
5. Tick the user to grant access. Use **Transfer ownership** only if the other person should own the file.

The other person logs in at `https://budget.hamradio.my` with their own Google account and opens the shared budget.

### Notes and caveats

- With Google as the provider, the User Directory username must match the Google email address.
- Google OAuth consent screens in **Testing** only allow accounts listed as test users.
- Password login is disabled after OpenID is enabled. Keep server access available for rollback.
- Existing budget files are transferred to the first OpenID user.
- Multiple people can use the same budget, but avoid editing the same transaction at the same moment.
- To roll back, remove the `openid` row and reactivate the password auth row in the server database, or restore the pre-OpenID backup.
- The app UI is currently the simplest way to configure this. If configuring through environment variables instead, use `ACTUAL_OPENID_DISCOVERY_URL`, `ACTUAL_OPENID_CLIENT_ID`, `ACTUAL_OPENID_CLIENT_SECRET`, and `ACTUAL_OPENID_SERVER_HOSTNAME`.

### Related PWA cache note

Cloudflare previously cached `sw.js` for 6 months, which delayed PWA updates. A scoped cache rule now bypasses cache for `budget.hamradio.my/sw.js`. If the installed PWA still shows an old build, open `https://budget.hamradio.my/?reload-from-server` or clear the PWA storage.
