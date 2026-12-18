import { Concert, IBookingInfo, NewConcert } from "@/type";



 export const AddConcertData = async (concertInfo:NewConcert,token:string) => {
  const res = await fetch("http://localhost:5000/concert", {
    method: "POST",
    headers: { "content-type": "application/json",
      authorization:`Bearer ${token}`
     },
    body: JSON.stringify(concertInfo),
  });
  if(!res.ok){
    throw new Error("failed to add concert data")
  }
  const data = await res.json()
  return data
};

 export const GetConcertById= async(_id:string,token:string):Promise<Concert>=>{
    const res= await fetch(`http://localhost:5000/concert/${_id}`,{
      headers:{authorization:`Bearer ${token}`}
    })
    if(!res.ok){
        throw new Error("failed to fected get concertby id")
    }
    const data = await res.json()
    return data
}

 export const bookingData=async(BoookingInfo:IBookingInfo)=>{
  const res = await fetch(`http://localhost:5000/booking`,{
    method:"POST",
    headers:{"content-type" : "application/json" },
    body:JSON.stringify(BoookingInfo)
  })
  if(!res.ok){
    throw new Error("failed to fetched")
  }
  const data = await res.json()
  return data;
}