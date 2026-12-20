# CredVault Project Report

## Overview
CredVault is a browser-based certificate issuing and verification platform.

## Implemented Features
- Certificate application submission
- Phone number validation
- Unique application IDs in the `APP-0001` format
- Request form with gender radio buttons and all Indian states/union territories
- Application tracking
- Admin login with session protection
- Admin approve and issue workflow
- Application rejection
- Certificate ID generation
- Printable certificate page (browser print / save as PDF)
- Certificate verification
- Certificate revocation
- Responsive desktop and mobile UI

## Storage
The project uses browser `localStorage` for applications and certificates, and `sessionStorage` for the active admin session.
The shared `storage.js` helper reads and saves the same records on student and admin pages and allocates non-repeating IDs. Open pages on the same origin to share browser storage.

## Main Files
- `index.html` - Main navigation
- `request.html` / `script.js` - Submit applications
- `track.html` / `track.js` - Track applications
- `verify.html` / `verify.js` - Verify certificates
- `certificate.html` / `certificate.js` - View and print issued certificates
- `admin-login.html` / `admin-login.js` - Admin authentication
- `admin-application.html` / `admin-application.js` - Approve or reject applications
- `admin-certificates.html` / `admin-certificates.js` - Manage and revoke certificates

## Test Credentials
- Username: `admin`
- Password: `admin`

## Browser Test Results
- Application submission and status tracking passed.
- Invalid phone format was blocked by form validation.
- Admin login, certificate issue, and certificate verification passed.
- Active certificates opened the printable certificate page; revoked certificate pages were blocked.
- Rejected applications did not show an issue action.
- Revoked certificates were rejected by verification.
- Logout redirected protected admin pages to login.
- Desktop and narrow/mobile layouts were checked with no horizontal overflow.
- No browser JavaScript errors were observed.

## Screenshots
- [Home page](./screenshots/home.png)
- [Request form](./screenshots/request-form.png)
- [Issued certificate](./screenshots/certificate.png)

## Testing Checklist
1. Submit an application with a valid 10-digit phone number and note the generated application ID.
2. Confirm the application status is Pending.
3. Track the application using its ID.
4. Log in to the admin panel.
5. Approve an application and confirm a certificate ID is generated.
6. Verify the certificate using the verify page.
7. Reject another application and confirm its status.
8. Revoke an issued certificate and confirm it remains listed as Revoked and is no longer valid.
9. Logout and confirm direct admin access is blocked.
10. Test all pages at desktop and mobile sizes.

## Limitations
This is a frontend prototype. Browser storage is not shared across devices, and credentials/authorization are not protected by a server. A database and server-side authentication should be added before production use.
