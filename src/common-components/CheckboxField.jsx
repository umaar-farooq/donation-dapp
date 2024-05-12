import React from "react";

const CheckboxField = ({Id, Describedby, Type, TailwindClasses}) => {
  return (
    <>
      <input
        id={Id}
        aria-describedby={Describedby}
        type={Type}
        className={`w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 ${TailwindClasses}`}
        required
      />
    </>
  );
};

export default CheckboxField;
