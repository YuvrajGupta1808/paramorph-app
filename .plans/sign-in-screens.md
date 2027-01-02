# The screens for sign-in and credits

- Issue: none
- Status: Active. Waits until the owner has read how the repos connect, in `docs/architecture.md` of paramorph-studio
- Started: 2027-01-01

## Goal

A person signs up, signs in, sees the AI credits that are left and learns at zero whom to contact, without losing the open drawing.

The goal for all repos, what the owner decided and the order are on [one page in paramorph-studio](https://github.com/YuvrajGupta1808/paramorph-studio/blob/develop/.plans/sign-in-and-credits/README.md).

## Out of scope

- The AI panel with the total and the price of a request. It comes with the AI.
- Saving projects to an account.
- What the server does. That is the [plan of `identity`](https://github.com/YuvrajGupta1808/paramorph-identity/blob/develop/.plans/sign-in-and-credits.md).

## Approach

The screens use the colors, buttons and fields that the app has today. The pictures are mock-ups: the real app of 2026-12-25 with the planned parts drawn on top. The blue sign is a stand-in. The screens use the app's own sign (BASE-9). The chat in them is an example of Paramorph's own AI, which does not exist yet.

- A new package `packages/account` holds the screens and one client for the [API](https://github.com/YuvrajGupta1808/paramorph-identity/blob/develop/.plans/sign-in-and-credits/api.md). The other packages do not know the server. The package gets its row in `packages/README.md`, and its texts go into `packages/i18n`.
- Every call has a time limit of 10 seconds. The slowest answers are those that send an email, and they take about 4. Only reading the state is tried again, twice.
- The server's address comes in when the app is built, as `PARAMORPH_API_URL`. Without it the app shows no sign-in at all and works as today. So the code can be merged before anything is online, and a person who runs the app alone is not asked to sign in.
- The anti-forgery token stays in memory. The app stores nothing about the account in the browser.

### Login

![Login page](sign-in-screens/1-login.png)

- It covers the left side, and the drawing stays open behind it.
- "Sign in" in the top bar opens it.
- A failed try says: "That did not work. Check your email and password. New here? Open the link in our email first. After 5 wrong passwords, sign-in with a password pauses for 5 minutes."
- After the sign-in the page closes and the person is back in the drawing.
- The staff's address is at the bottom. The picture does not show it.

### Sign up

![Sign up](sign-in-screens/2-sign-up.png)

- It asks for the address only. "Send me the link" always leads to "Check your email". That page has a link back to the login, for somebody who opens the email on another device.
- The link opens a new tab with "Choose a password". It needs at least 15 characters and no special signs, and a password manager can fill it in.
- Then the new tab says: "You are signed in here. If your drawing is open in another tab of this browser, go back to it. On another device, sign in there with your new password."
- The first tab notices the sign-in by itself, through the `BroadcastChannel` that the small window uses too. Reloading it would lose the drawing.
- The privacy page is linked here.

### The credit count

![The credit count in the app](sign-in-screens/3-credits.png)

- The top bar shows the credits that are left. Only this part of the picture is built with this plan.
- Until the AI panel is there, the panel that the app has today stays as it is. It gets the line "Uses your own key, not your credits".
- When the server does not answer, the top bar shows "Offline" and no number.

### Out of credits

![Out of credits](sign-in-screens/4-out-of-credits.png)

- The count turns orange. A click on it opens the message: what happened, what still works, and whom to contact.
- The later AI panel shows the same message, as in the picture.
- "Write an email" opens the person's email program with the staff's address.
- Everything else in the app stays as it is.

### The small screens

![Check your email, choose a password, forgotten password, account exists](sign-in-screens/5-other-sign-in-screens.png)

- "Choose a password" is the same page after a sign-up and after a forgotten password. It names the address, so nobody can be sent the link of another account without seeing it.
- "You already have an account" appears when Google or GitHub gives an address that is known. It names the ways in that the [closing page](https://github.com/YuvrajGupta1808/paramorph-identity/blob/develop/.plans/sign-in-and-credits/api.md#the-closing-page-of-the-small-window) passes on.
- "Sign in again" appears when somebody connects or removes a way in, or deletes the account, more than 10 minutes after the sign-in.

### Account

The round sign in the top bar opens a small menu: the email address, the ways to sign in with "Connect" or "Remove", "Sign out", "Sign out everywhere" and "Delete account". It uses the app's existing menu style and has no picture here.

### For every screen

- It works with the keyboard alone, and each field has a label that a screen reader reads.
- A message is text, not only a color.
- It works in the light and the dark theme, and from a width of 360 pixels.

### The privacy page

A plain page at `https://<domain>/privacy.html`, linked from the home page and the sign-up. It names:

- everything in the [tables](https://github.com/YuvrajGupta1808/paramorph-identity/blob/develop/.plans/sign-in-and-credits/database.md#tables),
- Google, GitHub and the email service, and what each of them gets,
- what the server's log holds and how long it is kept,
- the daily backups, which are kept 7 days and hold a deleted account that long,
- how to delete the account.

### The page itself

- `firebase.json` sets a Content Security Policy, and forbids other sites to show the app inside their page.
- Scripts may come only from the app's own address: `script-src 'self' 'unsafe-eval'`. The second part is needed today, because the geometry engine builds functions from text. Without it the app does not start (tried). Foreign scripts and scripts written into the page stay blocked. A stricter policy needs a new build of the engine, which is not part of this plan.
- Requests may go to every HTTPS address and to `localhost`. A shorter list is not possible today, because a person can type any address for their own AI key.
- The text tool loads `opentype.js` from another address today, and the policy would block it (tried). It becomes a package of the app, in the same version.
- No plugin can be loaded once sign-in is online ([before the public can sign up](https://github.com/YuvrajGupta1808/paramorph-studio/blob/develop/.plans/sign-in-and-credits/README.md#before-the-public-can-sign-up)).

### The tests in a real browser

`npm run test:scenarios` needs an app that is already running, and its [first run can hang](clean-layout.md#out-of-scope). So step 1 adds `npm run test:browser`, which starts the built app, runs the scenarios with a time limit and stops the app again. The hang is fixed in the same step. The [shared CI](https://github.com/YuvrajGupta1808/paramorph-studio/blob/develop/.plans/sign-in-and-credits/infra.md#the-shared-ci) runs this script in every repo that has it.

## Steps

- [ ] `npm run test:browser`, without the hang
- [ ] The screens, the credit count and the out-of-credits message
- [ ] The privacy page
- [ ] The headers in `firebase.json`, and `opentype.js` as a package

## Done when

With `npm test`, in a simulated browser:

- Each screen is right in each state: waiting, failed, offline, done. The server is a fake.
- Without `PARAMORPH_API_URL` the app shows no sign-in and sends no request.
- The credit count follows the server's answer. At 0 the message with the contact address opens, and a box can still be drawn and saved.
- The closing page does nothing when the app is not waiting, or with an unknown result.

With `npm run test:browser`, in a real browser and in CI. The runner learns two tabs and headers for it:

- A drawing is still open after a sign-in through the small window.
- With two tabs, a password chosen in the second signs in the first, and its drawing is still open.
- With the headers from `firebase.json` the app starts, and a text can be made.

## What can go wrong

- A person closes the small window of Google or GitHub. The login page waits at most 5 minutes and can be used again at once.
- The session ends during work. The next request to the server shows the login page, and the drawing stays.
- The policy blocks an address that the app needs, such as the one for fonts. The browser test opens the text tool, and the checks by hand go through the rest.

## Decisions

- **The login covers only the left side.** A page of its own would close the drawing.
- **Google and GitHub open in a small window.** Leaving the page would lose a drawing that is not saved.
