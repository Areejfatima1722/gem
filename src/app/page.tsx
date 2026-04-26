"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const bg =
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c";

  const renderPage = () => {
    if (page === "home")
      return (
        <div
          className="h-[60vh] flex flex-col justify-center items-center text-white bg-cover"
          style={{ backgroundImage: `url(${bg})` }}
        >
          <h1 className="text-4xl font-bold">My Portfolio</h1>
          <p>Next.js Developer</p>
        </div>
      );

    if (page === "about")
      return (
        <div className="p-6 text-center">
          <img src={bg} className="w-64 mx-auto mb-4" />
          <h2>About Me</h2>
          <p>I build modern web apps</p>
        </div>
      );

    if (page === "projects")
      return (
        <div className="p-6 text-center">
          <img src={bg} className="w-64 mx-auto mb-4" />
          <h2>Projects</h2>
          <p>My recent work</p>
        </div>
      );

    return (
      <div className="p-6 text-center">
        <img src={bg} className="w-64 mx-auto mb-4" />
        <h2>Contact</h2>
        <p>af172256@gmail.com</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex justify-between p-4 bg-black">
        <h1>Portfolio</h1>
        <div className="space-x-4">
          {["home", "about", "projects", "contact"].map((p) => (
            <button key={p} onClick={() => setPage(p)}>
              {p}
            </button>
          ))}
        </div>
      </nav>

      {renderPage()}

      <footer className="text-center p-4 bg-black">© 2026</footer>
    </div>
  );
}