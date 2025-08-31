import React from "react";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { Form, Link, useActionData, useNavigation } from "react-router-dom"; // Import Forms for form handling

const Signup = () => {
  const actionData = useActionData();

  const navigate = useNavigation();
  return (
    <section className="h-[calc(100vh-11rem)] flex items-center  flex-col justify-center">
      <div className="backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg w-full max-w-[600px] p-6">
        <h2 className="text-3xl font-family-sans font-extra text-center uppercase mb-4 dark:text-white">
          Sign up
        </h2>

        {actionData?.error && navigate.state === "idle" ? (
          <p
            className="text-red-600 text-center mb-2
          "
          >
            *{actionData?.error}*
          </p>
        ) : (
          ""
        )}
        <Form method="post" className="">
          <div className="p-2  bg-blue-500 rounded-sm mb-4 flex items-center gap-x-2 justify-center">
            <label
              htmlFor="email"
              className="font-family-sans text-white peer "
            >
              <FaUser className="inline mr-2" />
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              className="peer bg-blue-500 text-white w-full outline-none"
              placeholder="Enter your Full Name"
              required
            />
          </div>
          <div className="p-2  bg-blue-500 rounded-sm mb-4 flex items-center gap-x-2 justify-center">
            <label
              htmlFor="email"
              className="font-family-sans text-white peer "
            >
              <FaEnvelope className="inline mr-2" />
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="peer bg-blue-500 text-white w-full outline-none"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="p-2  bg-blue-500 rounded-sm mb-4 flex items-center gap-x-2 justify-center">
            <label htmlFor="password" className="font-family-sans text-white">
              <FaLock className="inline mr-2" />
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="bg-blue-500 text-white w-full outline-none"
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="p-2  bg-blue-500 rounded-sm mb-4 flex items-center gap-x-2 justify-center">
            <label htmlFor="password" className="font-family-sans text-white">
              <FaLock className="inline mr-2" />
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="bg-blue-500 text-white w-full outline-none"
              placeholder="Confirm your password"
              required
            />
          </div>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className={`${
                navigate.state === "submitting"
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              } text-white px-4 py-2 rounded`}
              disabled={navigate.state === "submitting"}
            >
              {navigate.state === "submitting"
                ? "Creating account..."
                : " Create Account"}
            </button>
          </div>

          <h1 className="font-family-sans text-center mt-4 dark:text-white">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 focus:text-purple-400 visited:text-purple-400 capitalize"
            >
              log in{" "}
            </Link>
          </h1>
        </Form>
      </div>
    </section>
  );
};

export default Signup;
