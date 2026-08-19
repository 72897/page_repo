import React from "react";

const About = () => (
  <main className="w-11/12 max-w-2xl mx-auto py-16 flex flex-col gap-4">
    <h1 className="text-3xl font-semibold">About</h1>
    <p>This project shows a complete sign up and log in flow in React: checked forms, protected pages and an account page.</p>
    <p>
      Accounts are stored only in your browser, with a hashed password. There is no server behind it, so please do not
      use a password that you use anywhere else.
    </p>
  </main>
);

export default About;
