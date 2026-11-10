import Banner from '@/component/homepage/Banner';
import CTA from '@/component/homepage/CTA';
import WhyChooseUs from '@/component/homepage/WhyChooseUs';
import React from 'react';

const HomePage = () => {
  return (
    <div>
   <Banner/>
   <WhyChooseUs/>
   <CTA/>
    </div>
  );
};

export default HomePage;