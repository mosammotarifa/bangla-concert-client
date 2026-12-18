import Link from "next/link";
import { ArrowRight, Ticket, Music2, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-[#100D1C] px-6 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-800 via-purple-700 to-fuchsia-700 px-7 py-16 md:px-14 lg:py-20 text-center">
          {/* Background Effects */}
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-fuchsia-400/20 blur-[100px]" />

          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-purple-300/20 blur-[100px]" />

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white mb-7">
              <Sparkles size={16} />
              Your Next Musical Adventure Awaits
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              Don&apos;t Just Listen To Music.
              <span className="block text-fuchsia-200">
                Live The Experience!
              </span>
            </h2>

            <p className="text-purple-100 text-base md:text-lg leading-8 max-w-2xl mx-auto mb-9">
              Get ready for unforgettable nights, incredible performances, and
              amazing memories. Find your favorite concerts and be part of the
              music!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                href="/concerts"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white text-purple-800 px-8 py-4 rounded-full font-bold hover:bg-purple-100 hover:scale-105 transition duration-300"
              >
                <Ticket size={19} />
                Book Your Tickets
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/artists"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 border border-white/50 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition duration-300"
              >
                <Music2 size={19} />
                Explore Artists
              </Link>
            </div>

            <p className="text-purple-200/80 text-sm mt-8">
              Feel the rhythm. Share the moment. Make memories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
