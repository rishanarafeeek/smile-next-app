"use client";

import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <PageWrapper>

      <section className="max-w-3xl mx-auto py-20 px-6">

        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center mb-6 text-[#5C4033]">
          Contact <span className="text-amber-600">Us</span>
        </h1>

        <p className="text-gray-700 text-center mb-10">
          Have questions or feedback? We'd love to hear from you.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#FAF3E0] border border-[#E0C3A3] shadow-lg rounded-xl p-8 space-y-6"
        >
          <div>
            <label className="block mb-2 font-medium text-[#5C4033]">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border border-[#D2B48C] rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-[#5C4033]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-[#D2B48C] rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-[#5C4033]">
              Message
            </label>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full border border-[#D2B48C] rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
              placeholder="Write your message..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#6F4E37] text-white py-3 rounded-lg hover:bg-[#5C4033] transition font-semibold"
          >
            Send Message
          </button>
        </form>

      </section>
    </PageWrapper>
  );
}