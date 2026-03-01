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

## Run it locally

```bash
git clone https://github.com/72897/page_repo.git
cd page_repo
npm install
npm start
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm start` | Development server |
| `npm run build` | Production build in `build/` |
| `npm test` | Unit tests |

Needs Node.js 22 or newer.

## Good to know

The accounts live in your browser, because there is no server. It shows how the parts work, but do not use it to protect real data.

## Author

Kunal Singh, [github.com/72897](https://github.com/72897)
