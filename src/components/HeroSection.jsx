export default function HeroSection() {
  return (
    <div className="relative w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg">
      {/* Background Image — using a professional team placeholder */}
      <img
        src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=900&q=80"
        alt="Team of professionals"
        className="w-full h-96 object-cover object-top"
      />

      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

      {/* CTA Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-4/5">
        <button className="w-full bg-[#1a5f7a]/90 backdrop-blur-sm text-white text-xl font-bold py-4 rounded-xl hover:bg-[#1a5f7a] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-100">
          Find Your Job
        </button>
      </div>
    </div>
  );
}