import React from "react";
import toast from "react-hot-toast";
import { useAuth } from "../AuthContext";
import Field from "../components/Field";
import useSubmit from "../components/useSubmit";

const box = "bg-richblack-800/50 border border-richblack-700 rounded-lg p-6 flex flex-col gap-4";
const button = "self-start bg-yellow-50 text-richblack-900 rounded-[8px] px-4 py-2 font-medium disabled:opacity-60";

const Dashboard = () => {
  const { user, updateName, changePassword, deleteAccount } = useAuth();

  const name = useSubmit(({ firstName, lastName }) => {
    updateName(firstName, lastName);
    toast.success("Name saved");
  });
  const password = useSubmit(async ({ current, next }, form) => {
    await changePassword(current, next);
    form.reset();
    toast.success("Password changed");
  });

  const removal = useSubmit(async ({ password }) => {
    if (!window.confirm("Delete your account? This cannot be undone.")) return;
    await deleteAccount(password);
    toast.success("Account deleted");
  });

  // "user" never contains the password hash, so the file is safe to keep
  function download() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(user, null, 2)], { type: "application/json" }));
    link.download = "my-account.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return (
    <main className="w-11/12 max-w-3xl mx-auto py-12 flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold">Hello, {user.firstName} {user.lastName}</h1>
        <p className="text-richblack-100 mt-2">
          {user.email}, <span className="capitalize">{user.accountType}</span>, joined on{" "}
          {new Date(user.joined).toLocaleDateString("en-IN", { dateStyle: "long" })}
        </p>
        <button onClick={download} className="underline mt-2">Download my data</button>
      </div>

      <form onSubmit={name.onSubmit} className={box}>
        <h2 className="text-xl font-semibold">Your name</h2>
        <Field label="First Name" name="firstName" defaultValue={user.firstName} />
        <Field label="Last Name" name="lastName" defaultValue={user.lastName} />
        <button className={button}>Save name</button>
      </form>

      <form onSubmit={password.onSubmit} className={box}>
        <h2 className="text-xl font-semibold">Change password</h2>
        <Field label="Current Password" type="password" name="current" autoComplete="current-password" />
        <Field label="New Password" type="password" name="next" autoComplete="new-password" />
        <button disabled={password.busy} className={button}>Change password</button>
      </form>

      <form onSubmit={removal.onSubmit} className={box}>
        <h2 className="text-xl font-semibold">Delete account</h2>
        <Field label="Password" type="password" name="password" autoComplete="current-password" />
        <button disabled={removal.busy} className={button}>Delete my account</button>
      </form>
    </main>
  );
};

export default Dashboard;
