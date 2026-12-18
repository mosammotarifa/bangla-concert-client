import { API_BASE_URL } from "@/lib/config";
import { Concert } from "@/type";
import Image from "next/image";
import Link from "next/link";

const AllConcert = async () => {
  const res = await fetch(`${API_BASE_URL}/concert`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("failed to all concert data");
  }
  const data: Concert[] = await res.json();

  return (
    <section className="min-h-screen bg-[#09090b] px-4 py-16 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[4px] text-purple-400">
            Live Music Experience
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Upcoming Concerts
          </h1>
          <p className="mt-3 text-gray-400">
            Discover unforgettable live music experiences.
          </p>
        </div>

        {/* Concert Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.map((concert) => (
            <div
              key={concert._id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#18181b] shadow-xl transition duration-300 hover:-translate-y-2 hover:border-purple-500/50"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={concert.image}
                  alt={concert.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                <span className="absolute left-4 top-4 rounded-full bg-purple-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
                  {concert.status}
                </span>

                <span className="absolute bottom-4 right-4 rounded-full bg-black/60 px-4 py-1.5 text-xs text-white backdrop-blur-md">
                  {concert.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-sm font-medium text-purple-400">
                  {concert.artist}
                </p>

                <h2 className="mt-2 text-2xl font-bold capitalize transition group-hover:text-purple-400">
                  {concert.title}
                </h2>

                {/* Event Information */}
                <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-purple-500/10 p-2.5 text-purple-400">
                      <span>📅</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Date & Time</p>
                      <p className="text-sm text-gray-200">
                        {new Date(
                          `${concert.date}T${concert.time}`,
                        ).toLocaleString("en-US", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-gray-500">Ticket Price</p>
                    <p className="mt-1 text-2xl font-bold text-white">
                      ৳{concert.price}
                    </p>
                  </div>

                  <Link href={`/all-bands/${concert._id}`}>
                    <button className="rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold transition hover:bg-purple-700">
                      View Details →
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllConcert;
