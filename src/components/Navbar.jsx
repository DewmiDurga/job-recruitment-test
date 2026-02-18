// import { useState } from "react";

// export default function Navbar() {
//   const [active, setActive] = useState("HOME");

//   const links = ["HOME", "Dashboard", "Job Posts", "Calender", "profile", "Logout"];

//   return (
//     <nav className="bg-white border-b border-gray-200 shadow-sm px-6 py-3 flex items-center justify-between">
//       {/* Logo */}
//       <div className="flex items-center gap-2">
//         <div className="w-12 h-12 rounded-full border-2 border-[#1a5f7a] flex items-center justify-center">
//           <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
//             <circle cx="16" cy="16" r="9" stroke="#1a5f7a" strokeWidth="2.5" />
//             <line x1="22" y1="22" x2="32" y2="32" stroke="#1a5f7a" strokeWidth="3" strokeLinecap="round" />
//             <circle cx="16" cy="16" r="4" fill="#1a5f7a" opacity="0.25" />
//           </svg>
//         </div>
//         <span className="text-[#1a5f7a] font-extrabold text-sm tracking-widest uppercase">Interlink</span>
//       </div>

//       {/* Nav Links */}
//       <ul className="flex items-center gap-8">
//         {links.map((link) => (
//           <li key={link}>
//             <button
//               onClick={() => setActive(link)}
//               className={`text-sm font-medium transition-colors duration-200 ${
//                 active === link
//                   ? "text-[#1a5f7a] border-b-2 border-[#1a5f7a] pb-0.5"
//                   : "text-gray-600 hover:text-[#1a5f7a]"
//               }`}
//             >
//               {link}
//             </button>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// }
export default function Navbar() {
  return (
    <nav className="w-full bg-gray-100 px-10 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <div className="text-xl font-bold text-gray-800">
        Interlink
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-6 list-none">
        <li className="font-semibold cursor-pointer">HOME</li>
        <li className="cursor-pointer">Dashboard</li>
        <li className="cursor-pointer">Job Posts</li>
        <li className="cursor-pointer">Calendar</li>
        <li className="cursor-pointer">Profile</li>
        <li className="cursor-pointer font-semibold">Logout</li>
      </ul>

    </nav>
  );
}
