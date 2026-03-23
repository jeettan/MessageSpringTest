"use client";

import Header from "./components/header";
import Hero from "./components/hero";
import Category from "./components/category";
import Demo from "./components/demo";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <Header />
      <Hero />
      <Category />
      <Demo />
    </div>
  );
}
