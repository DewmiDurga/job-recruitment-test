import { useState } from "react";

export default function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [experience, setExperience] = useState("");
  const [techStack, setTechStack] = useState("");

  return (
    <div className="flex items-center bg-white rounded-full shadow-md border border-gray-200 overflow-hidden mx-auto w-full max-w-3xl">
      {/* Search Icon + Input */}
      <div className="flex items-center flex-1 px-4 gap-2">
        <svg className="text-gray-400 w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search jobs..."
          className="flex-1 outline-none text-sm text-gray-700 py-3 bg-transparent"
        />
      </div>

      <Divider />

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="text-sm text-gray-600 bg-transparent outline-none px-3 py-3 cursor-pointer"
      >
        <option value="">Category ▾</option>
        <option>Engineering</option>
        <option>Design</option>
        <option>Marketing</option>
        <option>Finance</option>
      </select>

      <Divider />

      {/* Experience */}
      <select
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        className="text-sm text-gray-600 bg-transparent outline-none px-3 py-3 cursor-pointer"
      >
        <option value="">Experience ▾</option>
        <option>Entry Level</option>
        <option>Mid Level</option>
        <option>Senior</option>
      </select>

      <Divider />

      {/* Tech Stack */}
      <select
        value={techStack}
        onChange={(e) => setTechStack(e.target.value)}
        className="text-sm text-gray-600 bg-transparent outline-none px-3 py-3 cursor-pointer"
      >
        <option value="">Tech Stack ▾</option>
        <option>React</option>
        <option>Node.js</option>
        <option>Python</option>
        <option>Java</option>
      </select>

      {/* Search Button */}
      <button className="bg-[#1a5f7a] text-white text-sm font-semibold px-6 py-3 rounded-full m-1 hover:bg-[#154f68] transition-colors duration-200">
        Search
      </button>
    </div>
  );
}

function Divider() {
  return <div className="w-px h-6 bg-gray-200 shrink-0" />;
}