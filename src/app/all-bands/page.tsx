
// import AddConcert from '@/component/AddConert';
// import AllConcert from '@/component/AllConcert';
import AllConcert from '@/component/concert/AllConcert';
import React from 'react';

export const dynamic = "force-dynamic";

const AllBandsPage = () => {
    return (
        <div>
           {/* <AddConcert/> */}
           <AllConcert/>
        </div>
    );
};

export default AllBandsPage;