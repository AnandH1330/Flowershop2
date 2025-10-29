import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SignIn = () => {
  return (
    <section className="min-h-screen w-full bg-gradient-to-tr from-pink-400 to-orange-300 flex items-center justify-center px-4 py-12">
      <div className="bg-white shadow-lg rounded-3xl w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        
        {/* Left - Sign In Form */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-pink-500 sm:text-4xl">
              Sign in
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-black hover:underline"
              >
                Create a free account
              </Link>
            </p>

            <form action="#" method="POST" className="mt-8 space-y-5">
              <div>
                <label className="text-base font-medium text-gray-900">
                  Email address
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  className="mt-2 w-full h-10 px-3 py-2 text-sm border border-gray-300 rounded-md placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-base font-medium text-gray-900">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-sm font-semibold text-black hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <input
                  type="password"
                  placeholder="Password"
                  className="mt-2 w-full h-10 px-3 py-2 text-sm border border-gray-300 rounded-md placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <button
                type="button"
                className="w-full inline-flex items-center justify-center rounded-md bg-yellow-400 px-3.5 py-2.5 font-semibold text-black hover:bg-black hover:text-white transition"
              >
                Get started <ArrowRight className="ml-2" size={16} />
              </button>
            </form>

            {/* Social Buttons */}
            <div className="mt-6 space-y-3">
              <button
                type="button"
                className="w-full flex items-center justify-center rounded-md border border-gray-300 bg-white px-3.5 py-2.5 font-semibold text-gray-700 hover:bg-gray-100 transition"
              >
                <span className="mr-2">
                  <svg
                    className="w-6 h-6 text-rose-500"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z"></path>
                  </svg>
                </span>
                Sign in with Google
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-center rounded-md border border-gray-300 bg-white px-3.5 py-2.5 font-semibold text-gray-700 hover:bg-gray-100 transition"
              >
                <span className="mr-2">
                  <svg
                    className="h-6 w-6 text-[#2563EB]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z"></path>
                  </svg>
                </span>
                Sign in with Facebook
              </button>
            </div>
          </div>
        </div>

        {/* Right - Image */}
        <div className="hidden lg:flex items-center justify-center bg-white">
          <img
            src="https://i.pinimg.com/736x/11/8d/b8/118db877ab933ac7d81ca27feb9804ff.jpg"
            alt="Sign In"
            className="object-cover w-full h-full max-h-[650px]"
          />
        </div>
      </div>
    </section>
  );
};

export default SignIn;
