import Booking from "@/component/booking/Booking";
import DeleteConcert from "@/component/booking/DeleteConcert";
import EditBooking from "@/component/booking/EditBooking";
import { GetConcertById } from "@/lib/action";
import { auth } from "@/lib/auth";

import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Music2,
 
} from "lucide-react";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";

const ConcertDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const jwtToken = await auth.api.getToken({
    headers: await headers()
  })
  console.log(jwtToken?.token)
  const concertdetail = await GetConcertById(id,jwtToken?.token);
  const formattedDate = new Date(
    `${concertdetail.date}T00:00:00`,
  ).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (!concertdetail) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-gray-800">Concert Not Found</h2>
        <Link href="/concerts" className="mt-5 text-purple-700">
          Back to Concerts
        </Link>
      </div>
    );
  }
  return (
    <main className="bg-[#faf9fc] min-h-screen py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <Link
          href="/concerts"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-purple-700 transition mb-8"
        >
          <ArrowLeft size={18} />
          Back to concerts
        </Link>
        {/* Edit & Delete Actions */}
        <div className="flex justify-end gap-3 mb-6">
      <EditBooking concertdetail={concertdetail}/>

          <DeleteConcert concertdetail= {concertdetail}/>
        </div>

        {/* Hero Image */}
        <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-xl">
          <Image
            src={concertdetail.image}
            alt={concertdetail.title}
            fill
            priority
            unoptimized
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 sm:p-10 text-white">
            <span className="inline-block bg-purple-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              {concertdetail.category}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-3">
              {concertdetail.title}
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 flex items-center gap-2">
              <Music2 size={21} />
              {concertdetail.artist}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 mt-10">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Event Information */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-7">
                Event Information
              </h2>

              <div className="grid sm:grid-cols-2 gap-7">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-50 text-purple-700 p-3 rounded-xl">
                    <CalendarDays size={23} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Event Date</p>
                    <p className="font-semibold text-gray-800">
                      {formattedDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-50 text-purple-700 p-3 rounded-xl">
                    <Clock3 size={23} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Event Time</p>
                    <p className="font-semibold text-gray-800">
                      {concertdetail.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 sm:col-span-2">
                  <div className="bg-purple-50 text-purple-700 p-3 rounded-xl">
                    <MapPin size={23} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Location</p>
                    <p className="font-semibold text-gray-800">
                      {concertdetail.location}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* About Concert */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">
                About This Concert
              </h2>

              <p className="text-gray-600 leading-8 text-base sm:text-lg whitespace-pre-line">
                {concertdetail.description}
              </p>
            </section>

            {/* Artist Information */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Performing Artist
              </h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
                  <Music2 size={27} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {concertdetail.artist}
                  </h3>
                  <p className="text-sm text-gray-500">Featured Artist</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Booking Sidebar */}
          <Booking concertdetail={concertdetail} />
        </div>
      </div>
    </main>
  );
};

export default ConcertDetailsPage;
