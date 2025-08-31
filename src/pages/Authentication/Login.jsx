import React from "react";
import {
  Form,
  Link,
  useActionData,
  useSearchParams,
  useNavigation,
} from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const [searchParams] = useSearchParams();
  const message = searchParams.get("message");
  // useSearchParams is used to read query parameters from the URL
  const navigate = useNavigation();

  // Use useActionData to get any error messages from the action
  // This is useful for displaying errors that occur during form submission
  const actionData = useActionData();
  const error = actionData?.error;
  console.log(navigate);
  return (
    <>
      <section className="h-[calc(100vh-11rem] flex items-center  flex-col justify-center">
        <div className="backdrop-blur-md bg-white/10 border w-full max-w-[600px] border-white/30 rounded-xl shadow-lg  p-6">
          <h2 className="text-3xl font-family-sans font-extra text-center uppercase mb-4 dark:text-white">
            Login
          </h2>
          {message && (
            <p className="text-primary capitalize text-center mb-2">{message}</p>
          )}
          {error && navigate.state === "idle" ? (
            <p className="text-red-600 text-center mb-2">*{error}*</p>
          ) : (
            ""
          )}

          {/* Form for user login */}

          <Form method="post" className="">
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

            <div className="flex items-center justify-center">
              <button
                type="submit"
                disabled={navigate.state === "submitting"}
                className={`${
                  navigate.state === "submitting"
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                } text-white px-4 py-2 rounded`}
              >
                {navigate.state === "submitting" ? "Logging in..." : "Login"}
              </button>
            </div>

            <h1 className="font-family-sans text-center mt-4 dark:text-white">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-600 focus:text-purple-400 visited:text-purple-400 capitalize"
              >
                Sign up{" "}
              </Link>
            </h1>
          </Form>
        </div>
      </section>
    </>
  );
};

export default Login;
