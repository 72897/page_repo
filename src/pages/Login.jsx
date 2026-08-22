import React from "react";
import { Link } from "react-router-dom";
import loginImg from "../assets/login.png";
import LoginForm from "../components/LoginForm";
import Template from "../components/Template";

const Login = () => (
  <Template
    title="Welcome Back"
    desc1="Build skills for today, tomorrow and beyond."
    desc2="Education to future-proof your career."
    image={loginImg}
  >
    <LoginForm />
    <p className="mt-6 text-richblack-100">
      No account yet? <Link to="/signup" className="text-blue-100 underline">Sign up</Link>
    </p>
  </Template>
);

export default Login;
