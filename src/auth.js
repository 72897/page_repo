// Accounts live in this browser only. It shows how the forms behave; it does not replace a server.
const ACCOUNTS = "accounts";
const SESSION = "session";
const ROUNDS = 210_000;

const hex = (bytes) => [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");

async function hash(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const options = { name: "PBKDF2", hash: "SHA-256", iterations: ROUNDS, salt: new TextEncoder().encode(salt) };
  return hex(await crypto.subtle.deriveBits(options, key, 256));
}

export function passwordProblems(password) {
  return [
    [password.length >= 8, "at least 8 characters"],
    [/[a-z]/.test(password) && /[A-Z]/.test(password), "a small and a capital letter"],
    [/\d/.test(password), "a number"],
  ].filter(([passed]) => !passed).map(([, text]) => text);
}

const ATTEMPTS = "attempts";
const LIMIT = 5;
const PAUSE = 60_000;
const SEEN = "lastVisit";
const WEEK = 7 * 24 * 60 * 60 * 1000;

export function createAuth(storage = localStorage, clock = Date.now) {
  const read = () => {
    try {
      return JSON.parse(storage.getItem(ACCOUNTS)) ?? {};
    } catch {
      return {};
    }
  };
  const write = (accounts) => storage.setItem(ACCOUNTS, JSON.stringify(accounts));
  const open = ({ salt, hash: _hash, ...user }) => user;
  const normal = (email) => email.trim().toLowerCase();
  const has = (accounts, email) => Object.hasOwn(accounts, email);

  async function check(email, password) {
    const accounts = read();
    const account = has(accounts, email) ? accounts[email] : null;
    return account && account.hash === (await hash(password, account.salt)) ? account : null;
  }

  // Counted per email, also for emails without an account, so the answer gives nothing away
  const readAttempts = () => {
    try {
      return JSON.parse(storage.getItem(ATTEMPTS)) ?? {};
    } catch {
      return {};
    }
  };
  function guard(email) {
    const { count = 0, last = 0 } = readAttempts()[`#${email}`] ?? {};
    const wait = last + PAUSE - clock();
    if (count >= LIMIT && wait > 0) throw new Error(`Too many attempts. Try again in ${Math.ceil(wait / 1000)} seconds`);
  }
  function countAttempt(email, failed) {
    const { [`#${email}`]: old, ...rest } = readAttempts();
    const fresh = old && clock() - old.last < PAUSE ? old.count : 0;
    storage.setItem(ATTEMPTS, JSON.stringify(failed ? { ...rest, [`#${email}`]: { count: fresh + 1, last: clock() } } : rest));
  }

  return {
    currentUser() {
      const last = Number(storage.getItem(SEEN)) || clock();
      if (clock() - last > WEEK) storage.removeItem(SESSION);
      storage.setItem(SEEN, String(clock()));
      const accounts = read();
      const email = storage.getItem(SESSION);
      return email && has(accounts, email) ? open(accounts[email]) : null;
    },

    async signup({ firstName, lastName, email, password, confirmPassword, accountType }) {
      const id = normal(email);
      if (!firstName.trim() || !lastName.trim()) throw new Error("Enter your first and last name");
      if (password !== confirmPassword) throw new Error("Passwords do not match");
      const missing = passwordProblems(password);
      if (missing.length) throw new Error(`The password needs ${missing.join(", ")}`);
      if (has(read(), id)) throw new Error("There is already an account for this email");
      const salt = crypto.randomUUID();
      const account = {
        email: id, firstName: firstName.trim(), lastName: lastName.trim(), accountType,
        joined: new Date().toISOString(), salt, hash: await hash(password, salt),
      };
      write({ ...read(), [id]: account });
      storage.setItem(SESSION, id);
      return open(account);
    },

    async login(email, password) {
      const id = normal(email);
      guard(id);
      const account = await check(id, password);
      countAttempt(id, !account);
      // The same words for both cases, so nobody can find out which emails have an account
      if (!account) throw new Error("Wrong email or password");
      storage.setItem(SESSION, account.email);
      return open(account);
    },

    logout: () => storage.removeItem(SESSION),

    updateName(email, firstName, lastName) {
      if (!firstName.trim() || !lastName.trim()) throw new Error("Enter your first and last name");
      const accounts = read();
      accounts[email] = { ...accounts[email], firstName: firstName.trim(), lastName: lastName.trim() };
      write(accounts);
      return open(accounts[email]);
    },

    async deleteAccount(email, password) {
      if (!(await check(email, password))) throw new Error("The password is wrong");
      const { [email]: _removed, ...rest } = read();
      write(rest);
      storage.removeItem(SESSION);
    },

    async changePassword(email, current, next) {
      if (!(await check(email, current))) throw new Error("The current password is wrong");
      const missing = passwordProblems(next);
      if (missing.length) throw new Error(`The password needs ${missing.join(", ")}`);
      const salt = crypto.randomUUID();
      const accounts = read();
      accounts[email] = { ...accounts[email], salt, hash: await hash(next, salt) };
      write(accounts);
    },
  };
}
