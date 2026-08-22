import React from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import Field from "./Field";
import useSubmit from "./useSubmit";

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const { busy, onSubmit } = useSubmit(async ({ email, password }) => {
    await login(email, password);
    toast.success("Logged In");
    navigate(location.state?.from ?? "/dashboard", { replace: true });
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col w-full gap-y-4 mt-6">
      <Field label="Email Address" type="email" name="email" placeholder="Enter email id" autoComplete="email" />
      <Field label="Password" type="password" name="password" placeholder="Enter password" autoComplete="current-password" />
      <button disabled={busy} className="bg-yellow-50 rounded-[8px] font-medium text-richblack-900 px-3 py-2 mt-6 disabled:opacity-60">
        {busy ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
};

export default LoginForm;
