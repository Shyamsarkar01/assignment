"use client";

import React from "react";

export default function Form() {

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    const form = e.currentTarget;

    const email = (
      form.elements.namedItem("email") as HTMLInputElement
    ).value;

    const response = await fetch("/api/form", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (data.success) {
      alert("Form Submitted");
    }
  };

  return (
    <section className="py-16 text-center">

      <h2 className="text-3xl font-bold mb-6">
        Join Our Newsletter
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          className="border p-3 rounded-lg w-72"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 ml-3 rounded-lg"
        >
          Submit
        </button>

      </form>

    </section>
  );
}
