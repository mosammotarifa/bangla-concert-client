'use client'
import { API_BASE_URL } from "@/lib/config";
import { Concert } from "@/type";
import { Trash2 } from "lucide-react";
import React from "react";

const DeleteConcert =  ({ concertdetail }: { concertdetail: Concert }) => {const handleDelete= async()=>{

    const res = await fetch( `${API_BASE_URL}/concert/${concertdetail._id}`, {
        method: "DELETE",  },
    );
    if(!res.ok){
        throw new Error("failed to ddelete")
    }
    const data = await res .json()
    console.log(data)
}

  return (
    <div>
      <button
        onClick={handleDelete}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-600 border border-red-200 font-semibold hover:bg-red-600 hover:text-white transition"
      >
        <Trash2 size={17} />
        Delete Concert
      </button>
    </div>
  );
};

export default DeleteConcert;
