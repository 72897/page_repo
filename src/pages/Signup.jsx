import React from "react";
import { Link } from "react-router-dom";
import signupImg from "../assets/signup.png";
import SignupForm from "../components/SignupForm";
import Template from "../components/Template";

const Signup = () => (
  <Template
    title="Learn to code with StudyNotion for free"
    desc1="Build skills for today, tomorrow and beyond."
    desc2="Education to future-proof your career."
    image={signupImg}
  >
    <SignupForm />
    <p className="mt-6 text-richblack-100">
      Already have an account? <Link to="/login" className="text-blue-100 underline">Log in</Link>
    </p>
  </Template>
);

export default Signup;
