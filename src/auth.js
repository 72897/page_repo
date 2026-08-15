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

export function createAuth(storage = localStorage) {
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

  return {
    currentUser() {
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
      const account = await check(normal(email), password);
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
