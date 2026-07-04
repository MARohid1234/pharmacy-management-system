import React from "react";
import { FcGoogle } from "react-icons/fc";
const Login = () => {
  return (
    <div className=" min-h-screen flex items-center justify-center bg-[#F7F7F7]">
      <div className="w-125 h-150 bg-white rounded-2xl ">
        <p className="mt-12 mx-12 text-gray-400">please enter your details</p>
        <h1 className="mx-12  pt-4 text-4xl font-bold">welcom back</h1>
        <input
          type="text"
          placeholder="Email address"
          className="mx-12 mt-12 border border-gray-400 p-3 w-100 rounded-2xl "
        />
        <input
          type="password"
          placeholder="password"
          className="mx-12 mt-6 border border-gray-400 p-3 w-100 rounded-2xl"
        />
        <p>
          <a
            href="/forgot-password"
            className="text-blue-600/70 flex justify-end mr-14 mt-3 underline font-bold "
          >
            Forgot Password?
          </a>
        </p>
        <button className="mx-12 mt-6 border border-gray-400 p-3 w-100 rounded-xl bg-[#397FF9] text-white font-semibold border-none transition-all duration-200 hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5
active:scale-95">
          sign up
        </button>
        <button
          className="flex items-center justify-center gap-2 mx-12 mt-6 border border-gray-400 p-3 w-100 rounded-xl font-semibold
          transition-all duration-200
          hover:bg-gray-100 hover:shadow-md hover:-translate-y-0.5
          active:scale-95 active:bg-gray-200"
        >
          <FcGoogle size={30} />
          Sign in with Google
        </button>

        <div className="flex ml-29 gap-3 font-semibold mt-5 ">
          <p className="text-gray-500 select-none">Don't have an acount?</p>
          <a href="http:" className="text-blue-600/90 ">Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
