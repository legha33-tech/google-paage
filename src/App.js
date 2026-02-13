import React, { useState } from "react";

function App() {
  const [search, setsearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleSearch = () => {
    if ((search, trim() !== "")) {
      window, open("https://www.google.com/search", "-blank");
    }
  };
  return (
    <div
      className={
        '${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"} min-h-screen flex flex-col'
      }
    >
      {/* ====== Top Navbar ====== */}
      <div className="flex justify-end p-4 space-x-4 items-center">
        <a href="#" className="hover:underline">
          Gmail
        </a>
        <a href="#" className="hover:underline">
          Images
        </a>

        {/*Dark mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 broder rounded"
        >
          {darkMode ? "Light ☀️" : "Dark 🌑"}
        </button>
      </div>

      {/* Google Logo */}
      <img
        src="data:image/png;base64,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"
        alt="Google Logo"
        className="mb-8 w-72"
      />

      {/* Search Input */}
      <div classname="relative w-full max-w-xl">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search Google..."
          classname="w-full px-5 py-3 border rounded-full shawdo-sm
            focus:outline-none focus;ring-2 focus:ring-blue-400 text-black"
        />

        {/* Seach Icon */}
        <span classname="absolute left-4 top-3.5 text-gray-400">🌑</span>
      </div>

      {/* Buttons */}
      <div className="mt-6 space-x-4">
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-gray-100 text-black rounded hover:bg-gray-200"
        >
          Google Search
        </button>

        <button
          onClick={handleSearch}
          className="px-6 py-2
            bg-gray-100 text-black rounded hover:bg-gray-200"
        >
          I am Feeling Lucky
        </button>
      </div>
    </div>
  );
}
export default App;
