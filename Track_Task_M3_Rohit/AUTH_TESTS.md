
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
- Pushed the changes to GitHub Pull Request #8.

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
- Database permissions are limited to SELECT,
  INSERT, UPDATE, and DELETE on the track_task database.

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
inline validation messages.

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

Registration:
- Accessibility score: 100/100
- Local browser audit

Login:
- Accessibility score: 100/100
- Local browser audit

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

The changes have been committed and pushed
to the individual Milestone 4 branch.

Integration into the shared main branch
must be confirmed before final submission.

## Remaining Milestone 4 Verification

- Repeat account functionality tests on
  the final deployed application.
- Verify the latest account changes after
  integration into the shared main branch.
- Complete any remaining manual accessibility checks.
- Perform further browser/device testing if required.
- Organize final screenshots and testing evidence.
- Complete the individual reflection.
- Help the group prepare final documentation
  and presentation materials.

## Conclusion

The Track Task account module has passed local
tests covering Registration, Login, Logout,
duplicate-account validation, incorrect credentials,
protected-page access control, server-side password
validation, and invalid CSRF token rejection.

Milestone 4 improvements include inline validation,
keyboard focus feedback, mobile layout checks,
and updated account page footers.

Both Registration and Login received Lighthouse
Accessibility scores of 100/100.

The earlier testing report also documents a
successful 30-minute session-expiration test.

The Milestone 4 changes have been committed and
pushed to GitHub Pull Request #8.

Final deployed-site verification, shared-branch
integration confirmation, and documentation
preparation remain before project submission.
