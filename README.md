# Login and signup pages

Login, signup and a protected dashboard, with real checks on every form.

## The problem it solves

Many login demos accept any email and password. They look finished but do not show how accounts work.

**What users run into**

- Forms say "error" without saying which field is wrong
- Password rules appear only after sending the form
- A reload logs the user out

## Features

- Signup and login with messages next to each field
- Password rules shown while typing
- Passwords are salted and hashed before they are saved
- The login pauses for a minute after five wrong passwords
- Dashboard that only opens after login
- Sessions end after a week without a visit
- Student and instructor accounts
- Accounts can be deleted with the password

## Built with

- React 19, React Router and Vite
- Tailwind CSS 4
- Web Crypto API
- Vitest

## How to run it

1. Install [Node.js](https://nodejs.org) 22 or newer.

2. On this page, click the green **Code** button, then **Download ZIP**. Extract the ZIP file.

3. Open the extracted folder. On Windows, click the address bar, type `cmd` and press Enter. A black window opens in this folder.

4. Install the libraries. This is needed only once.

   ```bash
   npm install
   ```

5. Start the app.

   ```bash
   npm start
   ```

6. Open http://localhost:3000 in your browser.

To stop the app, press Ctrl + C in the black window.

| Command | What it does |
| --- | --- |
| `npm start` | Development server |
| `npm run build` | Production build in `build/` |
| `npm test` | Unit tests |

## Good to know

The accounts live in your browser, because there is no server. It shows how the parts work, but do not use it to protect real data.

## Author

Kunal Singh, [github.com/72897](https://github.com/72897)
