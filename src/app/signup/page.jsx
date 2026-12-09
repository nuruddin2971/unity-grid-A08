"use client";

import { authClient } from "@/lib/auth-client";
import { redirect, useRouter } from "next/navigation";

import React from "react";

const SignUpPage = () => {
  const router = useRouter();

  const handleSignUp = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const { name, email, password, image } = Object.fromEntries(
      formData.entries(),
    );
    // console.log(user, "asdf");

    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
        callbackURL: "/",
      });

      if (error) {
        // console.log(error);
        return;
      }

      if (data) {
        console.log(data);
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error(error, "Sign up error:");
    }
  };

  return (
    <div>
      <form onSubmit={handleSignUp}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <label className="label">Name</label>
          <input name="name" type="text" className="input" placeholder="Name" />

          <label className="label">Email</label>
          <input
            name="email"
            type="email"
            className="input"
            placeholder="Email"
          />

          <label className="label">ImageURL</label>
          <input
            name="image"
            type="url"
            className="input"
            placeholder="Image"
          />

          <label className="label">Password</label>
          <input
            name="password"
            type="password"
            className="input"
            placeholder="Password"
          />

          <button type="submit" className="btn btn-neutral mt-4">
            Sign Up
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default SignUpPage;
