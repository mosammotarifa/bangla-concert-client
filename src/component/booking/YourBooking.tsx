import { auth } from '@/lib/auth';
import { API_BASE_URL } from '@/lib/config';
import { IBookingInfo } from '@/type';
import { headers } from 'next/headers';
import React from 'react';

const YourBooking =async () => {
    const session = await auth .api.getSession({
        headers:await headers()
    })
    const user= session?.user
    const res = await fetch(`${API_BASE_URL}/booking/${user?.email}`, {
        cache: "no-store",
    })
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