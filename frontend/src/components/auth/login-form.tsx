"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { loginUser } from "@/services/auth";

import { useAuthStore } from "@/store/auth-store";

import toast from "react-hot-toast";

export default function LoginForm() {

  const router =
    useRouter();

  const setToken =
    useAuthStore(
      (state) =>
        state.setToken
    );

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const submit = async () => {

    try {

      setLoading(true);

      const result =
        await loginUser(
          email,
          password
        );

      setToken(
        result.access_token
      );

      router.push(
        "/dashboard"
      );

    } catch (error) {

      console.error(
        error
      );

      toast.error(
        "Invalid email or password."
      );

    } finally {

      setLoading(
        false
      );

    }

  };

  return (

    <div

      className="
      w-full
      max-w-md
      rounded-3xl
      shadow-2xl
      p-10
      border
      border-slate-200
      dark:border-slate-700
      bg-white
      dark:bg-slate-900
      transition-all
      duration-300
      "

    >

      <div
        className="
        text-center
        mb-8
        "
      >

        <h1
          className="
          text-4xl
          font-bold
          text-slate-900
          dark:text-white
          "
        >
          PulseAI
        </h1>

        <p
          className="
          mt-2
          text-slate-500
          dark:text-slate-400
          "
        >
          AI-Powered Market Intelligence
        </p>

      </div>

      <div
        className="
        space-y-5
        "
      >

        <div>

          <label
            className="
            block
            text-sm
            font-medium
            mb-2
            text-slate-700
            dark:text-slate-300
            "
          >
            Email
          </label>

          <input
            className="
            w-full
            border
            border-slate-300
            dark:border-slate-700
            rounded-xl
            p-3
            bg-white
            dark:bg-slate-800
            text-slate-900
            dark:text-white
            placeholder:text-slate-400
            dark:placeholder:text-slate-500
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
            transition
            "
            value={email}
            onChange={(e)=>
              setEmail(
                e.target.value
              )
            }
            placeholder="Enter your email"
          />

        </div>

        <div>

          <label
            className="
            block
            text-sm
            font-medium
            mb-2
            text-slate-700
            dark:text-slate-300
            "
          >
            Password
          </label>

          <input
            className="
            w-full
            border
            border-slate-300
            dark:border-slate-700
            rounded-xl
            p-3
            bg-white
            dark:bg-slate-800
            text-slate-900
            dark:text-white
            placeholder:text-slate-400
            dark:placeholder:text-slate-500
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
            transition
            "
            type="password"
            value={password}
            onChange={(e)=>
              setPassword(
                e.target.value
              )
            }
            placeholder="Enter your password"
          />

        </div>

        <button
          onClick={submit}
          disabled={loading}
          className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          py-3
          rounded-xl
          font-semibold
          transition
          disabled:opacity-60
          "
        >
          {
            loading
            ? "Signing In..."
            : "Login"
          }
        </button>

      </div>

      <div
        className="
        mt-8
        text-center
        text-sm
        text-slate-500
        dark:text-slate-400
        "
      >

        Don't have an account?

        <Link
          href="/register"
          className="
          text-blue-600
          dark:text-blue-400
          ml-2
          hover:underline
          "
        >
          Register
        </Link>

      </div>

    </div>

  );

}