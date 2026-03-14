'use client';

import { Oswald, Inter } from 'next/font/google';

const oswald = Oswald({ subsets: ['latin'], weight: ['700'] });
const inter = Inter({ subsets: ['latin'], weight: ['600', '700'] });

export default function NewArrivalsBanner() {
  return (
    <div className="w-full flex flex-col items-center justify-center my-12">
      <span className={`${inter.className} text-[#A0A0A0] text-[15px] font-bold tracking-[0.25em] mb-4`}>
        NEW ARRIVALS
      </span>
      <div className="bg-[#F8F9FA] py-4 px-16 md:py-5 md:px-44 -skew-x-[12deg] inline-block">
        <h2 className={`${oswald.className} skew-x-[12deg] m-0 text-[45px] md:text-[75px] font-bold text-[#0F121F] uppercase tracking-wide leading-none`}>
          EXPLORE PARTS
        </h2>
      </div>
    </div>
  );
}
