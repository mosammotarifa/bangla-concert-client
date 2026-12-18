import {
  Ticket,
  ShieldCheck,
  Music2,
  Headphones,
  CreditCard,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Ticket,
    title: "Easy Ticket Booking",
    description:
      "Book your favorite concert tickets in just a few clicks with our simple and hassle-free booking process.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description:
      "Enjoy safe and secure transactions with a reliable payment experience every time you book.",
  },
  {
    icon: Music2,
    title: "Amazing Concerts",
    description:
      "Discover exciting live performances, music festivals, and unforgettable events from talented artists.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Our support team is here to help you with ticket bookings, event information, and your questions.",
  },
  {
    icon: CreditCard,
    title: "Flexible Booking",
    description:
      "Explore different ticket categories and choose the option that best fits your concert experience.",
  },
  {
    icon: Star,
    title: "Unforgettable Experience",
    description:
      "Be part of incredible musical moments and create beautiful memories with friends and family.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#100D1C] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-fuchsia-400 font-semibold text-sm uppercase tracking-[3px] mb-4">
            Why Bangla Concert
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">
              Us?
            </span>
          </h2>

          <p className="text-gray-400 leading-7">
            We make discovering concerts and booking tickets easier, safer, and
            more exciting. Here&apos;s why music lovers choose Bangla Concert.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-[#191429] border border-white/10 hover:border-fuchsia-500/50 hover:-translate-y-2 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-600/30 to-fuchsia-600/30 text-fuchsia-400 mb-6 group-hover:from-purple-600 group-hover:to-fuchsia-600 group-hover:text-white transition-all duration-300">
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-fuchsia-400 transition">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
