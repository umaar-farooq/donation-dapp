import React from "react";
import SocialAuth from "../../components/SocialAuth";
import { Link } from "react-router-dom";
import CustomButton from "../../common-components/CustomButton";
import CheckboxField from "../../common-components/CheckboxField";
import InputField from "../../common-components/InputField";

const ForgotPassword = () => {
  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto min-h-screen lg:py-0">
          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Forgot your password?
              </h1>
              <p className="font-light text-gray-500 dark:text-gray-400">
                Don't fret! Just type in your email and we will send you a code
                to reset your password!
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
                <div>
                  <InputField
                    Label={"Confirm Password"}
                    Type={"confirmPassword"}
                    Name={"confirmPassword"}
                    Id={"confirmPassword"}
                    Placeholder={"••••••••"}
                    TailwindClasses={""}
                  />
                </div>
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <CheckboxField
                      Id={"terms"}
                      Describedby={"terms"}
                      Type={"checkbox"}
                      TailwindClasses={""}
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label
                      for="terms"
                      className="font-light text-gray-500 dark:text-gray-300"
                    >
                      I accept the{" "}
                      <Link
                        className="font-medium text-blue-600 hover:underline dark:text-blue-500"
                        to=""
                      >
                        Terms and Conditions
                      </Link>
                    </label>
                  </div>
                </div>
                <CustomButton
                  Type={"submit"}
                  Content={"Reset Password"}
                  TailwindCss={""}
                />
                <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                  Return to{" "}
                  <Link
                    to="/login"
                    className="font-medium text-blue-600 hover:underline dark:text-blue-500"
                  >
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ForgotPassword;
