import { beforeEach, expect, test } from "vitest";
import { createAuth, passwordProblems } from "./auth";

let auth, data, now;
const person = {
  firstName: "Asha", lastName: "Rao", email: "Asha@Example.com",
  password: "Secret123", confirmPassword: "Secret123", accountType: "student",
};

beforeEach(() => {
  data = new Map();
  now = Date.UTC(2026, 0, 1);
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  };
  auth = createAuth(storage, () => now);
});

test("sign up, log out and log in again", async () => {
  await auth.signup(person);
  expect(auth.currentUser()).toMatchObject({ email: "asha@example.com", firstName: "Asha" });
  auth.logout();
  expect(auth.currentUser()).toBeNull();
  await auth.login(" asha@example.COM ", "Secret123");
  expect(auth.currentUser().lastName).toBe("Rao");
});
test("neither the password nor its hash reaches the page", async () => {
  const user = await auth.signup(person);
  expect(JSON.stringify([...data])).not.toContain("Secret123");
  expect(user).not.toHaveProperty("hash");
  expect(auth.currentUser()).not.toHaveProperty("salt");
});
test("wrong details are refused", async () => {
  await auth.signup(person);
  await expect(auth.login("asha@example.com", "nope")).rejects.toThrow("Wrong email or password");
  await expect(auth.login("constructor", "x")).rejects.toThrow("Wrong email or password");
  await expect(auth.signup(person)).rejects.toThrow("already an account");
  await expect(auth.signup({ ...person, email: "b@b.co", confirmPassword: "x" })).rejects.toThrow("do not match");
});
test("weak passwords are explained", () => {
  expect(passwordProblems("abc")).toHaveLength(3);
  expect(passwordProblems("Secret123")).toEqual([]);
});
test("changing the password needs the old one", async () => {
  const { email } = await auth.signup(person);
  await expect(auth.changePassword(email, "wrong", "Another123")).rejects.toThrow("current password");
  await auth.changePassword(email, "Secret123", "Another123");
  await expect(auth.login(email, "Secret123")).rejects.toThrow();
  await auth.login(email, "Another123");
});
test("five wrong passwords pause the login for a minute", async () => {
  const { email } = await auth.signup(person);
  for (let i = 0; i < 5; i++) await expect(auth.login(email, "wrong")).rejects.toThrow("Wrong email");
  await expect(auth.login(email, "Secret123")).rejects.toThrow("Try again in 60 seconds");
  now += 61_000;
  await auth.login(email, "Secret123");
  await expect(auth.login(email, "wrong")).rejects.toThrow("Wrong email");
});
test("a session ends after a week without a visit", async () => {
  await auth.signup(person);
  const day = 24 * 60 * 60 * 1000;
  auth.currentUser();
  now += 6 * day;
  expect(auth.currentUser()).not.toBeNull(); // every visit starts the week again
  now += 6 * day;
  expect(auth.currentUser()).not.toBeNull();
  now += 8 * day;
  expect(auth.currentUser()).toBeNull();
});
test("deleting an account needs the password and leaves other accounts alone", async () => {
  await auth.signup({ ...person, email: "other@example.com" });
  const { email } = await auth.signup(person);
  await expect(auth.deleteAccount(email, "wrong")).rejects.toThrow("password is wrong");
  await auth.deleteAccount(email, "Secret123");
  expect(auth.currentUser()).toBeNull();
  await expect(auth.login(email, "Secret123")).rejects.toThrow("Wrong email");
  await auth.login("other@example.com", "Secret123");
});
