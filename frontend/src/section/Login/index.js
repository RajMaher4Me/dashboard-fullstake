"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { FormLayout } from "@/layout";
import { ErrorMessage } from "@/components";
import { TextInput, Button } from "@/components";
import { setToken } from "@/redux/slice/userSlice";
import {inputChange} from "@/components";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const { email, password } = formData;

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed. Try again.");
        return;
      }

      dispatch(setToken({ token: data.token, user: data.user }));
      router.push("/dashboard");

    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <FormLayout
      title="Welcome Back 👋"
      subtitle="Login to your account to continue."
    >
      {error && <ErrorMessage error={error} />}

      <form onSubmit={handleLogin} className="space-y-6">

        <div>
          <label className="text-gray-300 text-sm mb-2 block">Email</label>
          <TextInput
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={inputChange(setFormData,setError)}
          />
        </div>

        <div>
          <label className="text-gray-300 text-sm mb-2 block">Password</label>
          <TextInput
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={inputChange(setFormData,setError)}
          />
        </div>

        <Button type="submit" className="w-full py-3 mt-2">
          Login
        </Button>
      </form>

      <div className="flex items-center my-6">
        <div className="grow h-px bg-white/20"></div>
        <p className="mx-2 text-sm text-gray-300">OR</p>
        <div className="grow h-px bg-white/20"></div>
      </div>

      <p className="text-gray-300 text-center text-sm">
        Don&apos;t have an account?
        <Link href="/register" className="text-blue-400 font-medium ml-1 hover:underline">
          Create one
        </Link>
      </p>
    </FormLayout>
  );
}
