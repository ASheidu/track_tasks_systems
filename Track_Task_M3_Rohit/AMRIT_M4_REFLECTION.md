# Milestone 4 — Individual Reflection

**Name:** Amrit Bhandari  
**Team:** CTRL  
**Course:** CSCI 426 — Web Programming  
**Project:** Track Task

## My Contribution

For the Track Task project, I was responsible for the Registration, Login, and Logout features. I developed these features using PHP, MySQL, HTML, CSS, and JavaScript.

In Milestone 4, I focused on improving the usability and accessibility of my account pages. I replaced JavaScript popup alerts with inline validation messages that appear beside the input fields. I also improved how the forms focus on invalid fields and remove error messages when users correct their information.

## What I Learned

Throughout this project, I learned how frontend and backend technologies work together. I better understood how PHP handles forms, how MySQL stores account information, and how sessions keep users logged in.

I also learned the importance of security features such as password hashing, prepared statements, server-side validation, and CSRF protection.

During Milestone 4, I learned how to use Lighthouse to check accessibility, how to test keyboard navigation, and how to use browser Developer Tools to examine form submissions.

## Challenges I Faced

One challenge was making form validation clear and easy to use. Initially, the forms displayed popup alerts. I improved this by using inline error messages and testing different invalid inputs.

Another challenge was testing security features. For example, I used Developer Tools to submit a Registration form with an invalid CSRF token. The server rejected the request and displayed an expired-form message.

I also had to make sure that my changes did not interfere with the shared project files or my teammates' work.

## Testing and Improvements

I tested Registration, Login, Logout, invalid passwords, duplicate accounts, protected-page access, and server-side validation without JavaScript.

I also tested keyboard navigation and visually inspected my pages in mobile view. Both Registration and Login received Lighthouse Accessibility scores of 100/100 in my local browser tests.

I updated outdated footer text and documented my testing results in `AUTH_TESTS.md`.

I committed my changes to the `m4-amrit-accounts` branch and submitted them through GitHub Pull Request #8.

## What I Would Improve in the Future

If I had more time, I would perform more testing on different browsers and physical mobile devices. I would also consider improving password recovery and providing additional accessibility features.

Before final submission, I want to verify that the latest account changes work correctly after integration and deployment.

## Conclusion

Working on Track Task helped me understand how to build, secure, test, and improve a web application. I gained practical experience with PHP, MySQL, JavaScript, accessibility testing, and GitHub collaboration.

This project also taught me that developing a website is not only about making features work, but also about making them secure, accessible, and easy for users to understand.