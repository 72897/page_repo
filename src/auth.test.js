import { beforeEach, expect, test } from "vitest";
import { createAuth, passwordProblems } from "./auth";

let auth, data;
const person = {
  firstName: "Asha", lastName: "Rao", email: "Asha@Example.com",
  password: "Secret123", confirmPassword: "Secret123", accountType: "student",
};

beforeEach(() => {
  data = new Map();
  auth = createAuth({
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  });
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
