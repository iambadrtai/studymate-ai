"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const handleRegister = async () => {
    const { data, error } = await authClient.signUp.email({
    name,email,password
    });

    if (error){
        setErrorMessage(error.message);
        return;
    }
    setIsSuccess(true)
  };
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault();handleRegister();}}>
        <label htmlFor="">Name</label>
        <input type="text" placeholder="Your name" required onChange={(e) => setName(e.target.value)} />

        <label htmlFor="">Email *</label>
        <input type="email" placeholder="youremail@email.com" required onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="">Password *</label>
        <input type="password" placeholder="Enter a unique password" required onChange={(e) => setPassword(e.target.value)} />

        <button>Continue</button>
      </form>
      {errorMessage && <p>{errorMessage}</p>}
      {isSuccess && <p>Registration successful!</p>}
    </div>
  );
}