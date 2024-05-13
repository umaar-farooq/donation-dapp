import React from "react";
import { Link } from "react-router-dom";
import CustomButton from "../../common-components/CustomButton";
import InputField from "../../common-components/InputField";

const CreatePassword = () => {
  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto min-h-screen lg:py-0">
          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="mb-1 text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Create new password
              </h1>
              <p className="font-light text-gray-500 dark:text-gray-400">
              Combine uppercase, lowercase, numbers, and symbols to create a strong password.
              </p>
              <form className="space-y-4 md:space-y-6" action="#">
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

                <CustomButton
                  Type={"submit"}
                  Content={"Create new Password"}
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

export default CreatePassword;
