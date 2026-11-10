import { auth } from '@/lib/auth';
import { IBookingInfo } from '@/type';
import { headers } from 'next/headers';
import React from 'react';

const YourBooking =async () => {
    const session = await auth .api.getSession({
        headers:await headers()
    })
    const user= session?.user
    const res = await fetch(`http://localhost:5000/booking/${user?.email}`)
    const data:IBookingInfo[] = await res .json()
    console.log(data)

    return (
        <div>
            {data.map(booking=> <span key={booking.userId}>
                {booking.artist}
            </span> ) }
        </div>
    );
};

export default YourBooking;