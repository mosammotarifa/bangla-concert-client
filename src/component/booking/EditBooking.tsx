"use client";
import { API_BASE_URL } from "@/lib/config";
import { Concert } from "@/type";
import { Pencil, Save, X } from "lucide-react";

import React, { useState } from "react";

const EditBooking = ({ concertdetail }: { concertdetail: Concert }) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userdata = {
      location: String(formData.get("location")),
      time: String(formData.get("time")),
      title: String(formData.get("title")),
      artist: String(formData.get("artist")),
      category: String(formData.get("category")),
      date: String(formData.get("date")),
      image: String(formData.get("image")),
      price: Number(formData.get("price")),
      description: String(formData.get("description")),
    };
    console.log("all user dta", userdata);
    const res = await fetch(`${API_BASE_URL}/concert/${concertdetail._id}`,{
        method:"PATCH",
        headers:{ 'content-type': 'application/json'},
        body:JSON.stringify(userdata)
    });
    if (!res.ok) {
      throw new Error("failed to fected get concertby id");
    }
    const data = await res.json();
    console.log(data)
    
  };

  return (
    <div>
      <button
        onClick={() => setIsEditOpen(true)}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition shadow-sm"
      >
        <Pencil size={17} />
        Edit Concert
      </button>
      {/* Edit Concert Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 sm:px-8 py-5 border-b border-gray-100">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Edit Concert
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Update your concert information
                </p>
              </div>

              <button
                onClick={() => setIsEditOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition"
              >
                <X size={22} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Concert Title */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Concert Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={concertdetail.title}
                    // value={formData.title}
                    // onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                {/* Artist */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Artist Name
                  </label>
                  <input
                    type="text"
                    name="artist"
                    defaultValue={concertdetail.artist}
                    // value={formData.artist}
                    // onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    name="category"
                    defaultValue={concertdetail.category}
                    // value={formData.category}
                    // onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>
                {/* price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    price
                  </label>
                  <input
                    type="number"
                    name="price"
                    defaultValue={concertdetail.price}
                    // value={formData.category}
                    // onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    defaultValue={concertdetail.date}
                    // value={formData.date}
                    // onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Time
                  </label>
                  <input
                    type="text"
                    name="time"
                    defaultValue={concertdetail.time}
                    // value={formData.time}
                    // onChange={handleChange}
                    required
                    placeholder="e.g. 7:00 PM"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                {/* Location */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    defaultValue={concertdetail.location}
                    // value={formData.location}
                    // onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                {/* Image */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="image"
                    defaultValue={concertdetail.image}
                    // value={formData.image}
                    // onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    // value={formData.description}
                    // onChange={handleChange}
                    defaultValue={concertdetail.description}
                    required
                    rows={5}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 resize-none"
                  />
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  //   disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition disabled:opacity-50"
                >
                  <Save size={18} />
                  {/* {loading ? "Saving..." : "Save Changes"} */}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditBooking;
