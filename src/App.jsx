import React from "react";
import Login from "./pages/login/login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/register/register";
import ForgotPassword from "./pages/forgot-password/forgotPassword";
import CreatePassword from "./pages/create-password/createPassword";
import PageNotFound from "./pages/page-not-found/pageNotFound";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/create-password" element={<CreatePassword />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
