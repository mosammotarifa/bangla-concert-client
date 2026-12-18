"use client";

import { AddConcertData } from "@/lib/action";
import { token } from "@/lib/auth-client";
import { NewConcert } from "@/type";
import {
  AlignLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Music2,
  Plus,
  Sparkles,
  Tag,
  Ticket,
  UserRound,
} from "lucide-react";

const AddConcert = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const concertData: NewConcert = {
      title: String(formData.get("title")),
      artist: String(formData.get("artist")),
      category: String(formData.get("category")),
      location: String(formData.get("location")),
      date: String(formData.get("date")),
      time: String(formData.get("time")),
      price: Number(formData.get("price")),
      image: String(formData.get("image")),
      description: String(formData.get("description")),
      status: formData.get("status") as NewConcert["status"],
    };
    try {
      const { data, error } = await token();
      console.log(data, error);
      if(error){
        throw new Error("failed to get authention token")
      }
      const result = await AddConcertData(concertData, data.token);
      console.log(result);
    } catch (error) {
      console.error("faied toadd error", error);
    }
  };

  const inputStyle =
    "w-full bg-[#171521] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all";

  const labelStyle = "block text-sm font-medium text-gray-300 mb-2";

  return (
    <div className="min-h-screen bg-[#0D0B14] p-4 md:p-8 text-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold mb-3">
            <Sparkles size={16} />
            CONCERT MANAGEMENT
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Create New <span className="text-purple-500">Concert</span>
          </h1>

          <p className="text-gray-400 mt-2">
            Bring the next unforgettable music experience to life.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-[#13111D] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {/* Card Header */}
          <div className="relative p-6 md:p-8 bg-gradient-to-r from-purple-950/70 to-pink-950/30 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                <Music2 size={28} className="text-purple-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold">Event Information</h2>
                <p className="text-sm text-gray-400 mt-1">
                  Fill in the details of your upcoming event.
                </p>
              </div>
            </div>

            <div className="absolute right-6 top-6 opacity-10 hidden sm:block">
              <Music2 size={90} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
            {/* Basic Information */}
            <section>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center">
                  <Music2 size={17} className="text-purple-400" />
                </div>
                <h3 className="font-semibold text-lg">Basic Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className={labelStyle}>Concert Title *</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Rock Nation Live"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Artist / Band *</label>
                  <div className="relative">
                    <UserRound
                      className="absolute left-4 top-3.5 text-gray-500"
                      size={18}
                    />
                    <input
                      type="text"
                      name="artist"
                      placeholder="e.g. Artcell"
                      required
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>Category *</label>
                  <div className="relative">
                    <Tag
                      className="absolute left-4 top-3.5 text-gray-500"
                      size={18}
                    />
                    <input
                      type="text"
                      name="category"
                      placeholder="e.g. Rock Concert"
                      required
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* Schedule & Location */}
            <section>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-pink-500/15 flex items-center justify-center">
                  <CalendarDays size={17} className="text-pink-400" />
                </div>
                <h3 className="font-semibold text-lg">Schedule & Location</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelStyle}>Event Location *</label>
                  <div className="relative">
                    <MapPin
                      className="absolute left-4 top-3.5 text-gray-500"
                      size={18}
                    />
                    <input
                      type="text"
                      name="location"
                      placeholder="Enter concert venue and address"
                      required
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelStyle}>Event Date *</label>
                    <div className="relative">
                      <CalendarDays
                        className="absolute left-4 top-3.5 text-gray-500 pointer-events-none"
                        size={18}
                      />
                      <input
                        type="date"
                        name="date"
                        required
                        className={`${inputStyle} pl-11 [color-scheme:dark]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelStyle}>Starting Time *</label>
                    <div className="relative">
                      <Clock3
                        className="absolute left-4 top-3.5 text-gray-500 pointer-events-none"
                        size={18}
                      />
                      <input
                        type="time"
                        name="time"
                        required
                        className={`${inputStyle} pl-11 [color-scheme:dark]`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* Ticket & Media */}
            <section>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                  <Ticket size={17} className="text-emerald-400" />
                </div>
                <h3 className="font-semibold text-lg">Ticket & Media</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>Ticket Price (৳) *</label>
                  <div className="relative">
                    <Ticket
                      className="absolute left-4 top-3.5 text-gray-500"
                      size={18}
                    />
                    <input
                      type="number"
                      name="price"
                      placeholder="e.g. 1200"
                      min="0"
                      required
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>Event Status *</label>
                  <select
                    name="status"
                    defaultValue="upcoming"
                    required
                    className={`${inputStyle} cursor-pointer`}
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className={labelStyle}>Concert Image URL *</label>
                  <div className="relative">
                    {/* <Image
                      className="absolute left-4 top-3.5 text-gray-500"
                      sizes={18}
                    /> */}
                    <input
                      type="url"
                      name="image"
                      placeholder="/concerts/rock-nation.jpg"
                      required
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Provide an image URL for your concert banner.
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* Description */}
            <section>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center">
                  <AlignLeft size={17} className="text-amber-400" />
                </div>
                <h3 className="font-semibold text-lg">About the Concert</h3>
              </div>

              <label className={labelStyle}>Event Description *</label>
              <textarea
                name="description"
                rows={5}
                placeholder="Tell your audience what makes this concert special..."
                required
                className={`${inputStyle} resize-none`}
              />
            </section>

            {/* Submit */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-900/30 transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                <Plus size={21} />
                Create Concert
              </button>

              <p className="text-center text-xs text-gray-500 mt-4">
                Make sure all event information is correct before submitting.
              </p>
            </div>
          </form>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          © 2026 Concert Admin Panel. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AddConcert;
