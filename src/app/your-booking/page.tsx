import { auth } from "@/lib/auth";
import { API_BASE_URL } from "@/lib/config";
import { IBookingInfo } from "@/type";
import { CalendarDays, Mail, Music2, Ticket, UserRound } from "lucide-react";
import { headers } from "next/headers";
import React from "react";

const YourBooking = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const res = await fetch(`${API_BASE_URL}/booking/${user?.email}`, {
    cache: "no-store",
  });
  const data: IBookingInfo[] = await res.json();
  console.log(data);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#29252B]">
            Booking Management
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage all your event bookings
          </p>
        </div>
        <span className="rounded-full bg-[#722F52]/10 text-[#722F52] px-4 py-2 text-sm font-semibold">
          {data.length} Bookings
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {data.map((booking) => (
          <div
            key={booking.userId}
            className="bg-[#FAF8F6] border border-[#722F52]/15 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <div className="bg-[#722F52] p-5 text-white">
              <div className="flex justify-between items-center">
                <span className="text-xs tracking-widest uppercase text-white/70">
                  Event Booking
                </span>
                <Music2 size={22} />
              </div>

              <h3 className="text-2xl font-bold mt-4">{booking.artist}</h3>
              <p className="text-white/80 text-sm mt-1">{booking.title}</p>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <CalendarDays size={17} className="text-[#722F52]" />
                  Booking Date
                </div>
                <span className="font-semibold text-[#29252B] text-sm">
                  {new Date(booking.date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#722F52]/10 p-2 rounded-full">
                  <UserRound size={18} className="text-[#722F52]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Customer Name</p>
                  <p className="font-semibold text-[#29252B]">
                    {booking.userName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#722F52]/10 p-2 rounded-full">
                  <Mail size={18} className="text-[#722F52]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">Email Address</p>
                  <p className="font-medium text-sm text-[#29252B] break-all">
                    {booking.userEmail}
                  </p>
                </div>
              </div>

              <div className="border-t border-dashed border-gray-300 pt-4 flex justify-between items-center">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Ticket size={18} className="text-[#722F52]" />
                  Total Price
                </div>
                <p className="text-xl font-bold text-[#722F52]">
                  ৳{booking.price.toLocaleString("en-BD")}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YourBooking;
