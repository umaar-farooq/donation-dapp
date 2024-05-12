import React from "react";

const SocialAuth = () => {
  return (
    <>
      <div className="flex flex-col gap-2">
        <button className="inline-flex h-10 w-full items-center justify-center sm:justify-start gap-2 rounded border border-slate-300 bg-white p-2 sm:pl-24 text-sm font-medium text-black outline-none focus:ring-2 focus:ring-[#333] focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
          <img
            src="https://www.svgrepo.com/show/512317/github-142.svg"
            alt="GitHub"
            className="h-[18px] w-[18px]"
          />
          Continue with GitHub
        </button>

        <button className="inline-flex h-10 w-full items-center justify-center sm:justify-start gap-2 rounded border border-slate-300 bg-white p-2 sm:pl-24 text-sm font-medium text-black outline-none focus:ring-2 focus:ring-[#333] focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="h-[18px] w-[18px]"
          />
          Continue with Google
        </button>

        <button className="inline-flex h-10 w-full items-center justify-center sm:justify-start gap-2 rounded border border-slate-300 bg-white p-2 sm:pl-24 text-sm font-medium text-black outline-none focus:ring-2 focus:ring-[#333] focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
          <img
            src="https://www.svgrepo.com/show/448234/linkedin.svg"
            alt="Google"
            className="h-[18px] w-[18px]"
          />
          Continue with LinkedIn
        </button>
      </div>
    </>
  );
};

export default SocialAuth;
