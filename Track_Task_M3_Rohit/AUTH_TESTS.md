
# Track Task — Authentication Test Report

## Team CTRL — Milestone 4 Final Verification

### My Contribution

Implemented Login, Registration, and Logout functionality
using PHP and MySQL for the Track Task website.

For Milestone 4, improved form validation, accessibility,
and usability using JavaScript and CSS. Performed additional
authentication and security testing.

## Tests Completed

### 1. User Registration — PASS

- Created a test account successfully.
- Registration saved user information in MySQL.
- Registration redirected to the Login page.
- The success message was displayed correctly.

### 2. Login Authentication — PASS

- Logged in using registered credentials.
- The credentials were verified successfully.
- Login redirected to dashboard.php.
- Successfully opened the integrated Dashboard locally.

### 3. Protected Page Access — PASS

- Accessed tasks.php after successful login.
- Confirmed that the authenticated session was active.
- Attempted to access tasks.php after logout.
- Unauthenticated access redirected to Login.

### 4. Logout — PASS

- Logged out using the website's Logout control.
- Logout returned the user to the Login page.
- Attempted to reopen tasks.php after logout.
- Access was denied until the user signed in again.

### 5. Session Expiration — PASS (Previously Documented)

- The earlier test report records a 30-minute
  inactivity timeout test.
- The authenticated session was left inactive.
- After the inactivity period, tasks.php was refreshed.
- The application redirected to the Login page.
- The message "Your session expired. Please sign in again."
  was reported as displayed correctly.
- This result comes from previously recorded testing,
  not a newly repeated Milestone 4 timeout test.

### 6. Invalid Password Authentication — PASS

- Entered a registered email with an incorrect password.
- The Login page displayed an authentication error.
- Authentication was denied.
- The user remained on the Login page.
- The application did not reveal whether the email
  or password was incorrect.

### 7. Duplicate Account Registration — PASS

- Submitted registration using an existing email
  and an existing username.
- The application displayed "This email is already registered."
- The application displayed "This username is already taken."
- Duplicate registration was rejected.

### 8. Independent Duplicate Validation — PASS

- Tested an existing email with a new username.
- Only the duplicate-email error appeared.
- Tested a new email with an existing username.
- Only the duplicate-username error appeared.
- Confirmed both validation checks work independently.
- Both duplicate registration attempts were rejected.

### 9. Server-Side Password Confirmation — PASS

- Opened the Registration page in Microsoft Edge.
- Disabled JavaScript using Developer Tools.
- Submitted two different passwords.
- PHP rejected the invalid registration request.
- The page displayed "Passwords must match."
- The error appeared below Confirm Password.
- Confirmed password confirmation works without JavaScript.

### 10. Server-Side Password Strength Validation — PASS

- Disabled JavaScript in Microsoft Edge Developer Tools.
- Submitted an invalid password.
- PHP rejected the registration.
- The message "Use 8–64 characters with a capital letter
  and a number." appeared.
- Confirmed password requirements are enforced server-side.
- Re-enabled JavaScript and verified the form's
  interactive validation and Reset behavior.

### 11. Logout GET Request Security — PASS

- Signed in using a registered test account.
- Confirmed that the protected My Tasks page opened.
- Opened logout.php directly using a GET request.
- The server displayed "Logout requires a POST request."
- Returned to the My Tasks page without signing in again.
- Confirmed the authenticated session remained active.
- Verified that GET requests cannot log users out.

## Additional Milestone 4 Tests

### 12. Inline Form Validation — PASS

- Replaced popup validation alerts with inline error messages.
- Tested an invalid password and confirmed the error appeared.
- Corrected the password and confirmed the error disappeared.
- Tested mismatched passwords and confirmed the error appeared.
- Reset the form and confirmed validation messages cleared.

### 13. Registration Accessibility — PASS

- Ran Lighthouse Accessibility in Microsoft Edge.
- Registration page received a score of 100/100.
- Manually tested Tab and Shift + Tab navigation.
- Tested Show Password checkboxes using Space.
- Confirmed visible keyboard focus indicators.
- Additional manual accessibility checks may still be required.

### 14. Login Accessibility — PASS

- Ran Lighthouse Accessibility in Microsoft Edge.
- Login page received a score of 100/100.
- The automated audit reported no scored accessibility failures.
- Additional manual accessibility checks may still be required.

### 15. Mobile Layout Visual Checks — PASS

- Inspected Login and Registration in mobile view.
- Confirmed the visible form fields, buttons,
  and links fit the selected mobile viewport.
- No overlapping elements were observed in
  the inspected sections.
- Physical mobile device testing remains pending.

### 16. Invalid CSRF Token Rejection — PASS

- Located the hidden csrf_token field.
- Replaced its value with an intentionally invalid token.
- Submitted valid registration information with
  the invalid token.
- The application displayed "This form has expired."
- The registration request was rejected.
- Opened a fresh Registration page and confirmed
  it loaded normally.

### 17. Account Footer Update — PASS

- Removed the outdated Milestone 3 footer text
  from Login and Registration.
- Updated both footers to "Track Task | CSCI 426".
- Verified the updated footers in the local browser.
- Committed the changes to the m4-amrit-accounts branch.
- Pushed the changes through GitHub Pull Request #8.
- Confirmed that both updated footers appear
  on the live Render website.

## Security Features Implemented

### Password Security

- Passwords are hashed using password_hash().
- Login verifies passwords using password_verify().
- Plaintext passwords are not stored in the users table.
- Password confirmation is validated on the server.
- Password complexity is validated on the server.
- JavaScript checks password strength and confirmation.

### Database Security

- Database access uses prepared SQL statements.
- SQL queries use parameterized placeholders.
- The application uses a dedicated MySQL user.
- The local database account was configured with
  SELECT, INSERT, UPDATE, and DELETE permissions
  on the track_task database.

### Session Security

- PHP sessions maintain authenticated user information.
- Session IDs are regenerated after successful login.
- Protected pages require authentication.
- The application implements a 30-minute inactivity timeout.
- Logout destroys the authenticated session.
- A rejected GET logout request preserves the session.

### Form Security

- Registration uses server-side validation.
- Duplicate email and username checks are implemented.
- Duplicate checks work independently.
- CSRF tokens protect POST requests.
- Invalid CSRF tokens are rejected by the server.
- Authentication errors use generic messages.
- Validation works even when JavaScript is disabled.
- Logout accepts POST requests only.

## Milestone 4 UI/UX Improvements

For Milestone 4, the Login and Registration forms
were improved to provide clearer validation feedback.

### Changes Made

- Replaced JavaScript popup alerts with inline errors.
- Displayed error messages near affected fields.
- Added focus feedback for invalid inputs.
- Cleared messages after corrections or Reset.
- Preserved password strength and visibility controls.
- Updated the account page footers.

### AI-Assisted Improvement

ChatGPT was used to review account-form usability
and suggest improvements.

A recommendation was to replace popup alerts with
inline validation messages and improve focus behavior.

This recommendation was incorporated into the account
forms to help users identify and correct mistakes
more easily.

## Combined Local Integration Testing

Rohit previously reported that the merged project
passed local checks for registration, login,
Dashboard navigation, displayed username,
protected pages, logout, session expiration,
and account isolation.

Additional individual local testing confirmed
that Registration and Login could be completed
successfully with the integrated Dashboard.

## Accessibility Verification Summary

Tool: Lighthouse in Microsoft Edge

Environment: Localhost

Registration:
- Accessibility score: 100/100
- Local browser audit
- Reported desktop device mode
- Evidence: M4_Amrit_Test_Evidence/registration_lighthouse_100.png

Login:
- Accessibility score: 100/100
- Local browser audit
- Reported desktop device mode
- Evidence: M4_Amrit_Test_Evidence/login_lighthouse_100.png

Manual checks:
- Registration keyboard navigation
- Visible focus indicators
- Show Password checkbox interaction
- Mobile layout visual inspection of both pages

A Lighthouse score of 100 does not guarantee
complete accessibility compliance. Additional
manual checks may still be necessary.

## GitHub and Version Control

Repository:
https://github.com/ASheidu/track_tasks_systems

Branch:
m4-amrit-accounts

Pull Request:
https://github.com/ASheidu/track_tasks_systems/pull/8

Milestone 4 changes include:
- account.js validation improvements
- account.css validation styles
- login.php footer update
- register.php footer update
- AUTH_TESTS.md documentation update
- AMRIT_M4_REFLECTION.md individual reflection
- Two Lighthouse accessibility screenshots

All changes were committed and pushed to the
m4-amrit-accounts branch.

Pull Request #8 was successfully merged into
the shared main branch on December 8, 2026.

## Individual Reflection

My Milestone 4 individual reflection is completed
and included in the project repository.

File:
AMRIT_M4_REFLECTION.md

The reflection discusses:
- My Login, Registration, and Logout contributions.
- Improvements to form usability and accessibility.
- Security and validation testing.
- Challenges encountered during development.
- What I learned throughout the project.
- Improvements I would make in the future.

## Live Deployment Verification

Deployment URL:
https://track-task-m3.onrender.com

### Checks Confirmed

- The live website loads.
- The Login page opens successfully.
- The Registration page opens successfully.
- The Login footer displays "Track Task | CSCI 426".
- The Registration footer displays "Track Task | CSCI 426".

These checks confirm that the updated account-page
footers are visible on the deployed website.

### Verification Still Needed

The complete authentication flow has not yet been
independently reverified on the final deployed version.

The remaining deployment checks include:
- Successful Registration on Render.
- Successful Login using the deployed database.
- Dashboard navigation after Login.
- Logout from the deployed application.
- Protected-page access after Logout.
- Inline validation behavior on the deployed version.

These tests were completed locally but should also
be verified against the final deployed application.

## Remaining Milestone 4 Verification

- Complete final live authentication testing on Render.
- Confirm any remaining manual accessibility requirements.
- Perform additional physical-device testing if required.
- Organize representative Login and Registration
  validation screenshots for the final documentation.
- Confirm that Rohit includes my authentication
  testing report, reflection, and Lighthouse evidence.
- Help prepare the final team presentation.

## Conclusion

The Track Task account module passed local tests
covering Registration, Login, Logout, duplicate-account
validation, incorrect credentials, protected-page
access control, server-side password validation,
and invalid CSRF token rejection.

Milestone 4 improvements include inline validation,
keyboard focus feedback, mobile layout checks,
and updated account page footers.

Both Registration and Login received Lighthouse
Accessibility scores of 100/100 in local audits.

The earlier testing report also documents a
successful 30-minute session-expiration test.

My updated authentication testing documentation,
individual reflection, and Lighthouse screenshots
have been added to GitHub.

Pull Request #8 was merged into the shared main
branch on December 8, 2026.

The latest account-page footer changes have also
been confirmed on the live website.

Final live authentication testing, representative
screenshots, and group documentation preparation
remain before final submission.
