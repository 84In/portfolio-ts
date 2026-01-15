"use client";

import Navbar from "./navbar";
import Footer from "./footer";

export default function BaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center border border-blue-500">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 pt-28">{children}</main>
      <Footer />
    </div>
  );
}
