import React from "react";
import InputField from "../../common-components/InputField";
import CustomButton from "../../common-components/CustomButton";
import SocialAuth from "../../components/SocialAuth";
import { Link } from "react-router-dom";
import CheckboxField from "../../common-components/CheckboxField";

const login = () => {
  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto min-h-screen lg:py-0">
          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Sign in to your account
              </h1>
              <p className="font-light text-gray-500 dark:text-gray-400">
                Welcome back! Please enter your email and password to access
                your account.
              </p>
              <form className="space-y-4 md:space-y-6" action="#">
                <div>
                  <InputField
                    Label={"Your Email"}
                    Type={"email"}
                    Name={"email"}
                    Id={"email"}
                    Placeholder={"name@company.com"}
                    TailwindClasses={""}
                  />
                </div>
                <div>
                  <InputField
                    Label={"Password"}
                    Type={"password"}
                    Name={"password"}
                    Id={"password"}
                    Placeholder={"••••••••"}
                    TailwindClasses={""}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <CheckboxField
                        Id={"remember"}
                        Describedby={"remember"}
                        Type={"checkbox"}
                        TailwindClasses={""}
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label
                        htmlFor="remember"
                        className="text-gray-500 dark:text-gray-300"
                      >
                        Remember me
                      </label>
                    </div>
                  </div>
                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-500"
                  >
                    Forgot password?
                  </Link>
                </div>
                <CustomButton
                  Type={"submit"}
                  Content={"Sign in"}
                  TailwindCss={""}
                />
                <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                  Don’t have an account yet?{" "}
                  <Link
                    to="/register"
                    className="font-medium text-blue-600 hover:underline dark:text-blue-500"
                  >
                    Sign up
                  </Link>
                </p>
              </form>
              <div className="flex w-full items-center gap-2 py-1 text-sm text-slate-600 dark:text-white mt-0">
                <div className="h-px w-full bg-slate-200 dark:bg-gray-700"></div>
                OR
                <div className="h-px w-full bg-slate-200 dark:bg-gray-700"></div>
              </div>
              <SocialAuth />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default login;
