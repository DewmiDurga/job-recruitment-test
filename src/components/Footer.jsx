export default function Footer() {
  return (
    <footer className="bg-[#1a3a4a] text-white pt-10 pb-6 px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-4 gap-8 text-sm">
        {/* Company Info */}
        <div className="text-gray-300 space-y-1">
          <p>University of Moratuwa, Bandaranayake</p>
          <p>Mawatha</p>
          <p>Moratuwa, Sri Lanka</p>
          <p>Tel: +94 112 388 655</p>
          <p>Email: info@interlink.com</p>
        </div>

        {/* Job Seekers */}
        <div>
          <h4 className="font-bold text-white mb-3">Job Seekers</h4>
          <ul className="space-y-1 text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">Register Now</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Search Jobs</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Login</a></li>
          </ul>
        </div>

        {/* Employers */}
        <div>
          <h4 className="font-bold text-white mb-3">Employers</h4>
          <ul className="space-y-1 text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">Post a Job</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Advertise</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-white mb-3">Quick Links</h4>
          <ul className="space-y-1 text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
          </ul>
        </div>
      </div>

      {/* Social Icons + Copyright */}
      <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/10 pt-6">
        <div className="flex gap-3">
          {/* Facebook */}
          <SocialIcon color="#1877F2" label="Facebook">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </SocialIcon>

          {/* Instagram */}
          <SocialIcon color="#E1306C" label="Instagram">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="white" />
          </SocialIcon>

          {/* WhatsApp */}
          <SocialIcon color="#25D366" label="WhatsApp">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </SocialIcon>

          {/* LinkedIn */}
          <SocialIcon color="#0A66C2" label="LinkedIn">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </SocialIcon>
        </div>

        <p className="text-gray-400 text-xs">2025, Interlink.com</p>
      </div>
    </footer>
  );
}

function SocialIcon({ color, label, children }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110"
      style={{ backgroundColor: color }}
    >
      <svg
        className="w-4 h-4 text-white"
        fill="none"
        stroke="white"
        strokeWidth="2"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </a>
  );
}