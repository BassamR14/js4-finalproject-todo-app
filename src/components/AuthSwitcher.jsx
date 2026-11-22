"use client";

import { useState } from "react";
import LoginForm from "./LoginForm";
import RegistrationForm from "./RegistrationForm";

export default function AuthSwitcher() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {showLogin ? <LoginForm /> : <RegistrationForm />}
      <button
        type="button"
        className="cursor-pointer text-sm text-accent-strong hover:underline"
        onClick={() => {
          setShowLogin((prev) => !prev);
        }}>
        {showLogin
          ? "Don't have an account? Create one here"
          : "Have an account? Log in here"}
      </button>
    </div>
  );
}
