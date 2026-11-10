"use client";
import { bookingData } from "@/lib/action";
import { useSession } from "@/lib/auth-client";
import { Concert, IBookingInfo } from "@/type";

import { ArrowRight, CalendarDays, Clock3, Ticket } from "lucide-react";

const Booking = ({ concertdetail }: { concertdetail: Concert }) => {
  const { data: session } = useSession();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const date = String(formData.get("date"));
    if (!date) {
      alert("set the date ");
      return;
    }
    if (!session?.user) {
      alert("where the human");
      return;
    }
    const BookingInfo: IBookingInfo = {
      date: date,
      price: concertdetail.price,
      artist: concertdetail.artist,
      title: concertdetail.title,
      userName: session?.user?.name,
      userEmail: session?.user?.email,
      userId: session?.user?.id,
    };
    const result = await bookingData(BookingInfo);
    console.log(result);
  };

  return (
    <aside className="lg:col-span-1">
      <form
        onSubmit={handleSubmit}
        className="lg:sticky lg:top-28 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
      >
        <div className="bg-gradient-to-r from-purple-700 to-indigo-600 p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Ticket size={20} />
            <span className="font-medium text-purple-100">
              Ticket Reservation
            </span>
          </div>

          <p className="text-sm text-purple-100">
            Secure your spot at this event
          </p>
        </div>

        <div className="p-6">
          <p className="text-gray-500 text-sm mb-2">Ticket Price</p>

          <div className="flex items-end gap-2 mb-7">
            <span className="text-4xl font-extrabold text-gray-900">
              ৳{concertdetail.price.toLocaleString("en-US")}
            </span>
            <span className="text-gray-400 text-sm mb-1">/ person</span>
          </div>

          <div className="border-y border-dashed border-gray-200 py-5 space-y-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="bookingDate"
                className="text-gray-500 text-sm flex items-center gap-2"
              >
                <CalendarDays size={17} />
                Event Date
              </label>

              <input
                type="date"
                id="bookingDate"
                name="date"
                required
                //   defaultValue={date}
                //   min={date}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-semibold outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500 text-sm flex items-center gap-2">
                <Clock3 size={17} />
                Time
              </span>
              <span className="font-semibold text-gray-800 text-sm">
                {concertdetail.time}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 w-full flex items-center justify-center gap-3 bg-purple-700 hover:bg-purple-800 text-white py-4 rounded-xl font-bold transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Book Now
            <ArrowRight size={19} />
          </button>

          <p className="text-center text-xs text-gray-400 mt-4">
            Your next unforgettable experience starts here.
          </p>

          <div className="mt-5 flex justify-center">
            <span
              className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                concertdetail.status === "upcoming"
                  ? "bg-green-50 text-green-700"
                  : concertdetail.status === "ongoing"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-gray-100 text-gray-500"
              }`}
            >
              {concertdetail.status}
            </span>
          </div>
        </div>
      </form>
    </aside>
  );
};

export default Booking;
