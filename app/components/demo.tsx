"use client";

import { useState } from "react";
import { HiOutlineSparkles } from "react-icons/hi";
import toast from "react-hot-toast";
import { contactSchema } from "../lib/contact";

export default function Demo() {
  const [country, setCountry] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRequestDemo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = contactSchema.safeParse({
      fullName,
      email,
      country,
      message,
    });

    if (!result.success) {
      console.log(result);
      toast.error("Failed validation, try again");
      return;
    }

    const trimmedMessage = message.trim();
    const payload = {
      fullName: fullName.trim().replace(/\s+/g, " "),
      email: email.trim(),
      country: country.trim(),
      ...(trimmedMessage ? { message: trimmedMessage } : {}),
    };

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        toast.error("Submission failed. Please try again.");
        return;
      }

      setFullName("");
      setEmail("");
      setCountry("");
      setMessage("");
      toast.success("Message sent!");
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-10 py-12 sm:py-16">
      <div className="flex flex-col items-center justify-center gap-4 px-6 text-center">
        <button
          type="button"
          className="rounded-full inline-flex items-center gap-2 bg-gray-200 px-4 py-2 text-sm font-medium text-gray-900 shadow-sm transition hover:bg-gray-400"
        >
          <HiOutlineSparkles />
          Get Started
        </button>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
          Request a Demo
        </h2>
        <p className="text-sm text-zinc-700 sm:text-base">
          Our team will walk you through the platform
        </p>
      </div>

      <div className="mx-auto mt-2 w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm md:flex-row md:items-stretch md:justify-center">
          <div className="relative w-full md:w-1/2">
            <img
              src="/assets/ship.jpg"
              alt="Shipping container"
              className="w-full object-cover md:absolute md:inset-0 md:h-full md:w-full"
            />
          </div>
          <div className="w-full p-6 sm:p-8 md:w-1/2 md:p-10">
            <h3 className="text-xl font-semibold text-gray-900">
              Tell us about your request
            </h3>
            <p className="mt-2 text-zinc-500">
              Fill in the details and we'll get back to you within 2 hours.
            </p>
            <form
              onSubmit={handleRequestDemo}
              className="mt-4 flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-gray-900">
                  Full name *
                  <input
                    id="full-name"
                    type="text"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm"
                    placeholder="Full Name"
                    required
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium text-gray-900">
                  Email *
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm"
                    placeholder="Email"
                    required
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-900">
                Select country *
                <select
                  id="country"
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                  className={`rounded-md border border-gray-300 px-4 py-2 text-sm ${
                    country ? "text-gray-900" : "text-gray-400"
                  }`}
                  required
                >
                  <option value="" disabled>
                    Select country
                  </option>
                  <option value="malaysia">Malaysia</option>
                  <option value="thailand">Thailand</option>
                  <option value="japan">Japan</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-900">
                Message (Optional)
                <textarea
                  id="message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="min-h-[120px] resize-none rounded-md border border-gray-300 px-4 py-2 text-sm"
                  placeholder="Tell us about your needs"
                ></textarea>
              </label>

              <button
                type="submit"
                className="cursor-pointer w-full rounded-none bg-black px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                disabled={isSubmitting}
              >
                <span className="inline-flex items-center justify-center gap-2">
                  {isSubmitting && (
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      aria-hidden="true"
                    />
                  )}
                  {isSubmitting ? "Submitting..." : "Request Demo"}
                </span>
              </button>
              <p className="text-center text-zinc-500">
                No credit card required. Free personalized walkthrough
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
