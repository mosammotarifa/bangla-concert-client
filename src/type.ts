export type Concert = {
  _id: string;
  title: string;
  artist: string;
  category: string;
  location: string;
  date: string;
  time: string;
  price: number;
  image: string;
  description: string;
  status: "upcoming" | "ongoing" | "completed";
};
export type NewConcert =Omit<Concert,"_id">

export type IBookingInfo={
  date: string,
      price: number,
      artist: string
      title: string
      userName: string
      userEmail: string
      userId:string
}