import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { passwordProblems } from "../auth";
import { useAuth } from "../AuthContext";
import Field from "./Field";
import useSubmit from "./useSubmit";

const SignupForm = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState("student");
  const [password, setPassword] = useState("");
  const missing = passwordProblems(password);

  const { busy, onSubmit } = useSubmit(async (form) => {
    await signup({ ...form, accountType });
    toast.success("Account Created");
    navigate("/dashboard", { replace: true });
  });

  return (
    <div>
      <div className="flex bg-richblack-800 p-1 my-6 rounded-full max-w-max" role="group" aria-label="Account type">
        {["student", "instructor"].map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={accountType === type}
            onClick={() => setAccountType(type)}
            className={`py-2 px-5 rounded-full capitalize transition-all duration-200 ${
              accountType === type ? "bg-richblack-900 text-richblack-5" : "text-richblack-200"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <div className="flex max-sm:flex-col gap-4">
          <Field label="First Name" name="firstName" placeholder="Enter First Name" autoComplete="given-name" />
          <Field label="Last Name" name="lastName" placeholder="Enter Last Name" autoComplete="family-name" />
        </div>
        <Field label="Email Address" type="email" name="email" placeholder="Enter email" autoComplete="email" />
        <div className="flex max-sm:flex-col gap-4">
          <Field
            label="Create Password"
            type="password"
            name="password"
            placeholder="Enter password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Field label="Confirm Password" type="password" name="confirmPassword" placeholder="Confirm password" autoComplete="new-password" />
        </div>
        <p className="text-sm text-richblack-100" aria-live="polite">
          {missing.length ? `The password needs ${missing.join(", ")}.` : "This password is fine."}
        </p>
        <button disabled={busy} className="w-full bg-yellow-50 rounded-[8px] font-medium text-richblack-900 px-3 py-2 disabled:opacity-60">
          {busy ? "Creating..." : "Create Account"}
        </button>
      </form>
    </div>
  );
};

export default SignupForm;
