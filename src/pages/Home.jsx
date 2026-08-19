import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

const Home = () => {
  const { user } = useAuth();
  return (
    <main className="grow flex flex-col justify-center items-center text-center gap-6 w-11/12 mx-auto py-24">
      <h1 className="text-4xl font-semibold">{user ? `Welcome back, ${user.firstName}` : "Learn to code at your own pace"}</h1>
      <p className="max-w-xl text-richblack-100">
        Create an account as a student or an instructor, and keep your details in one place.
      </p>
      <Link to={user ? "/dashboard" : "/signup"} className="bg-yellow-50 text-richblack-900 rounded-[8px] px-5 py-3 font-medium">
        {user ? "Open dashboard" : "Create an account"}
      </Link>
    </main>
  );
};

export default Home;
