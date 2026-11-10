import Link from "next/link";
import { ArrowRight, Play, Music2, Ticket } from "lucide-react";

export default function Banner() {
  return (
    <section className="relative min-h-[650px] flex items-center overflow-hidden bg-[#100D1C]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=2000')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#100D1C] via-[#100D1C]/90 to-[#100D1C]/40" />

      {/* Gradient Effects */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-300 text-sm mb-8">
            <Music2 size={16} />
            Feel The Music, Live The Moment
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Experience The
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">
              Magic Of Music
            </span>
            Like Never Before.
          </h1>

          {/* Description */}
          <p className="text-gray-300 text-base sm:text-lg leading-8 max-w-xl mb-9">
            Discover the biggest concerts, enjoy unforgettable live
            performances, and connect with your favorite artists. Your next
            musical adventure starts here!
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/concerts"
              className="flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold hover:scale-105 transition shadow-lg shadow-purple-600/30"
            >
              <Ticket size={19} />
              Explore Concerts
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/about"
              className="flex items-center gap-3 px-7 py-4 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition"
            >
              <Play size={18} />
              Discover More
            </Link>
          </div>

          {/* Statistics */}
          <div className="flex flex-wrap gap-10 mt-14 pt-8 border-t border-white/20">
            <div>
              <h3 className="text-3xl font-extrabold text-white">50+</h3>
              <p className="text-sm text-gray-400 mt-1">Live Concerts</p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-white">100+</h3>
              <p className="text-sm text-gray-400 mt-1">Artists</p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-white">10K+</h3>
              <p className="text-sm text-gray-400 mt-1">Music Lovers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
