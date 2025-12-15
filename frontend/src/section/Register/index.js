"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {FormLayout} from "@/layout";
import {TextInput,Button,inputChange} from "@/components";
import { ErrorMessage } from "@/components";


export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed. Try again.");
        return;
      }

      router.push("/login");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <FormLayout
      title="Create an account ✨"
      subtitle="Join us and start building amazing things."
    >
      {error && (
        <ErrorMessage error={error} />
      )}

      <form onSubmit={handleRegister} className="space-y-5">
        <TextInput
          label="Full Name"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={inputChange(setFormData,setError)}
        />

        <TextInput
          label="Email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={inputChange(setFormData,setError)}
        />

        <TextInput
          label="Password"
          name="password"
          type="password"
          placeholder="Create a password"
          value={formData.password}
          onChange={inputChange(setFormData,setError)}
        />

        <TextInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          value={formData.confirmPassword}
          onChange={inputChange(setFormData,setError)}
        />

        <Button type="submit" className="w-full py-3 mt-2">
          Create Account
        </Button>
      </form>

      <div className="flex items-center my-6">
        <div className="grow h-px bg-white/20" />
        <p className="mx-2 text-sm text-gray-300">Already have an account?</p>
        <div className="grow h-px bg-white/20" />
      </div>

      <p className="text-gray-300 text-center text-sm">
        <span>Go back to</span>
        <Link
          href="/login"
          className="text-blue-400 font-medium ml-1 hover:underline"
        >
          Login
        </Link>
      </p>
    </FormLayout>
  );
}