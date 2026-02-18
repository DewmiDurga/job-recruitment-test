import { useState } from "react";

/* ─────────────────────────────────────────
   COMPONENT 1: Navbar
───────────────────────────────────────── */
function Navbar() {
  const [active, setActive] = useState("HOME");
  const links = ["HOME", "Dashboard", "Job Posts", "Calender", "profile", "Logout"];

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-11 h-11 rounded-full border-2 border-[#1a5f7a] flex items-center justify-center">
          <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
            <circle cx="16" cy="16" r="9" stroke="#1a5f7a" strokeWidth="2.5" />
            <line x1="22" y1="22" x2="32" y2="32" stroke="#1a5f7a" strokeWidth="3" strokeLinecap="round" />
            <circle cx="16" cy="16" r="4" fill="#1a5f7a" opacity="0.25" />
          </svg>
        </div>
        <span className="text-[#1a5f7a] font-extrabold text-xs tracking-widest uppercase">Interlink</span>
      </div>

      <ul className="flex items-center gap-6">
        {links.map((link) => (
          <li key={link}>
            <button
              onClick={() => setActive(link)}
              className={`text-sm font-medium transition-colors duration-200 ${
                active === link
                  ? "text-[#1a5f7a] border-b-2 border-[#1a5f7a] pb-0.5"
                  : "text-gray-500 hover:text-[#1a5f7a]"
              }`}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ─────────────────────────────────────────
   COMPONENT 2: SearchBar
───────────────────────────────────────── */
function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [experience, setExperience] = useState("");
  const [techStack, setTechStack] = useState("");

  return (
    <div className="flex items-center bg-white rounded-full shadow border border-gray-200 overflow-hidden mx-auto w-full max-w-2xl">
      <div className="flex items-center flex-1 px-4 gap-2">
        <svg className="text-gray-400 w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search jobs..."
          className="flex-1 outline-none text-sm text-gray-700 py-2.5 bg-transparent"
        />
      </div>

      <div className="w-px h-5 bg-gray-200" />
      <select value={category} onChange={(e) => setCategory(e.target.value)}
        className="text-xs text-gray-500 bg-transparent outline-none px-3 py-2.5 cursor-pointer">
        <option value="">Category ▾</option>
        <option>Engineering</option><option>Design</option><option>Marketing</option>
      </select>

      <div className="w-px h-5 bg-gray-200" />
      <select value={experience} onChange={(e) => setExperience(e.target.value)}
        className="text-xs text-gray-500 bg-transparent outline-none px-3 py-2.5 cursor-pointer">
        <option value="">Experience ▾</option>
        <option>Entry Level</option><option>Mid Level</option><option>Senior</option>
      </select>

      <div className="w-px h-5 bg-gray-200" />
      <select value={techStack} onChange={(e) => setTechStack(e.target.value)}
        className="text-xs text-gray-500 bg-transparent outline-none px-3 py-2.5 cursor-pointer">
        <option value="">Tech Stack ▾</option>
        <option>React</option><option>Node.js</option><option>Python</option>
      </select>

      <button className="bg-[#1a5f7a] text-white text-sm font-semibold px-5 py-2.5 rounded-full m-1 hover:bg-[#154f68] transition-colors">
        Search
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────
   COMPONENT 3: HeroSection
───────────────────────────────────────── */
function HeroSection() {
  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-lg">
      <img
        src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&q=80"
        alt="Professional team"
        className="w-full h-80 object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-4/5">
        <button className="w-full bg-[#1a5f7a]/90 backdrop-blur-sm text-white text-lg font-bold py-3.5 rounded-xl hover:bg-[#1a5f7a] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.01]">
          Find Your Job
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   COMPONENT 4: Footer
───────────────────────────────────────── */
function SocialIcon({ color, label, children }) {
  return (
    <a aria-label={label} href="#"
      className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
      style={{ backgroundColor: color }}>
      <svg className="w-4 h-4" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"
        strokeLinecap="round" strokeLinejoin="round">{children}</svg>
    </a>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1b3a4b] text-white pt-10 pb-6 px-8">
      <div className="max-w-4xl mx-auto grid grid-cols-4 gap-8 text-sm">
        <div className="text-gray-300 space-y-1 text-xs leading-relaxed">
          <p>University of Moratuwa, Bandaranayake</p>
          <p>Mawatha, Moratuwa, Sri Lanka</p>
          <p>Tel: +94 112 388 655</p>
          <p>Email: info@interlink.com</p>
        </div>

        <div>
          <h4 className="font-bold text-white mb-2 text-sm">Job Seekers</h4>
          <ul className="space-y-1 text-gray-300 text-xs">
            {["Register Now","Search Jobs","Login"].map(l => (
              <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-2 text-sm">Employers</h4>
          <ul className="space-y-1 text-gray-300 text-xs">
            {["Post a Job","Advertise","Terms of Service"].map(l => (
              <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-2 text-sm">Quick Links</h4>
          <ul className="space-y-1 text-gray-300 text-xs">
            {["About Us","Contact Us","FAQ"].map(l => (
              <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 border-t border-white/10 pt-6">
        <div className="flex gap-3">
          <SocialIcon color="#1877F2" label="Facebook">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </SocialIcon>
          <SocialIcon color="#E1306C" label="Instagram">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" strokeWidth="3" />
          </SocialIcon>
          <SocialIcon color="#25D366" label="WhatsApp">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </SocialIcon>
          <SocialIcon color="#0A66C2" label="LinkedIn">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </SocialIcon>
        </div>
        <p className="text-gray-400 text-xs">2025, Interlink.com</p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   PAGE ASSEMBLY
───────────────────────────────────────── */
export default function InterlinkPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Component 1 */}
      <Navbar />

      {/* Component 2 */}
      <div className="px-6 py-6">
        <SearchBar />
      </div>

      {/* Component 3 */}
      <div className="flex-1 px-6 pb-8">
        <HeroSection />
      </div>

      {/* Component 4 */}
      <Footer />
    </div>
  );
}