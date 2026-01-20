import React, { useState } from 'react'
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Report = () => {
  const [isTimeframeEnabled, setIsTimeframeEnabled] = useState(false)

  return (
    <div className='p-5 bg-white rounded-tl-[40px]'>
      <div className='flex flex-col'>
        <div className='flex flex-wrap gap-3 items-center justify-between'>
          <div className='flex gap-2 sm:gap-3 flex-wrap items-center'>
            <div className='rounded-full w-8 h-8 sm:w-10 sm:h-10 bg-white border-1 border-gray-300 flex justify-center items-center shrink-0 cursor-pointer hover:bg-gray-50 transition-colors'>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
                <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
              </svg>
            </div>
            <div className='min-w-[5.8rem] sm:w-22 h-8 rounded-4xl ring-1 ring-gray-300 bg-white cursor-pointer flex items-center gap-1 px-2 sm:gap-2 hover:ring-gray-400 transition-all'>
              <img className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0" src="/image1.png" alt="Armin A." />
              <p className='text-xs font-semibold whitespace-nowrap'>Armin A.</p>
            </div>
            <div className='min-w-[5.5rem] sm:w-22 h-8 rounded-4xl ring-1 ring-gray-300 bg-white cursor-pointer flex items-center gap-1 px-2 sm:gap-2 hover:ring-gray-400 transition-all'>
              <img className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0" src="/image2.png" alt="Eren Y." />
              <p className='text-xs font-semibold whitespace-nowrap'>Eren Y.</p>
            </div>
            <div className='min-w-[6.2rem] sm:w-22 h-8 rounded-4xl ring-1 ring-gray-300 bg-white cursor-pointer flex items-center gap-1 px-2 sm:gap-2 hover:ring-gray-400 transition-all'>
              <img className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0" src="/image3.png" alt="Mikasa A." />
              <p className='text-xs font-semibold whitespace-nowrap'>Mikasa A.</p>
            </div>
            <div className='w-8 h-8 sm:w-10 sm:h-10 border-1 rounded-full border-gray-300 flex justify-center items-center shrink-0'>
              <div className='w-6 h-6 sm:w-7 sm:h-7 text-white text-xs sm:text-sm flex justify-center items-center rounded-full bg-black border-2 border-white'>
                C
              </div>
            </div>
          </div>
          <div className='flex gap-2 sm:gap-3'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-1 border-gray-300 p-1.5 cursor-pointer hover:bg-gray-50 transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-1 border-gray-300 p-1.5 cursor-pointer hover:bg-gray-50 transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-1 cursor-pointer border-gray-300 p-1.5 hover:bg-gray-50 transition-colors"><path d="M12 2v13" /><path d="m16 6-4-4-4 4" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /></svg>
          </div>
        </div>
        <div className='flex flex-col lg:gap-3 lg:flex-row'>
          <div className='flex 2xl:w-[30%] flex-col 2xl:flex-row'>
            <div className='mt-5 flex flex-col'>
              <p className='text-3xl text-gray-300 mb-4 font-bold'>New Report</p>
              <p className='text-black text-xl  font-bold'>Revenue</p>
              <div className='flex flex-wrap gap-2'>
                <p className='text-3xl font-bold'>$528,976<span className='text-gray-300'>.82</span></p>
                <div className='h-8 w-16 text-white bg-pink-500 flex items-center justify-center rounded-2xl'>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 18.75 7.5-7.5 7.5 7.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 7.5-7.5 7.5 7.5" />
                  </svg>
                  <p>7.9%</p>
                </div>
                <div className='h-8 w-20 text-white bg-pink-500 flex items-center justify-center rounded-2xl'>
                  <p>$27,335<span className='text-gray-300'>.09</span></p>
                </div>
              </div>
              <div className='flex mt-2'>
                <p className='font-semibold'>vs prev. $501,641.73 Jun-1-Aug 31, 2023</p>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className='mt-5 flex flex-col lg:mt-8 w-full'>
            <div className='flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-start sm:items-center lg:justify-end gap-3 bg-white rounded-lg mb-4'>
              <div className='flex items-center gap-3'>
                <button
                  onClick={() => setIsTimeframeEnabled(!isTimeframeEnabled)}
                  className={`w-12 h-7 rounded-full relative transition-colors ${isTimeframeEnabled ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'
                    }`}
                >
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${isTimeframeEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}></div>
                </button>
                <span className='text-gray-600 font-medium'>Timeframe</span>
              </div>

              <button className='flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors'>
                <span className='text-gray-700 font-medium text-sm sm:text-base'>Sep 1 - Nov 30, 2023</span>
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4'>
              <div className='flex flex-col gap-3 p-4 border-1 border-gray-300 rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-white xl:col-span-2'>
                <p className='text-gray-400 font-semibold text-sm'>Top Sales</p>
                <p className='font-bold text-2xl'>72</p>
                <div className='flex justify-between items-center'>
                  <div className='flex items-center gap-1.5'>
                    <img className="w-5 h-5 rounded-full" src="/image3.png" alt="Mikasa" />
                    <p className='text-xs font-semibold'>Mikasa</p>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 cursor-pointer hover:translate-x-1 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </div>
              </div>
              <div className='flex flex-col gap-3 p-4 border-1 border-gray-300 bg-black text-white rounded-xl shadow-lg hover:shadow-xl transition-shadow xl:col-span-2'>
                <div className='flex justify-between items-start'>
                  <p className='text-gray-400 font-semibold text-sm'>Best Deal</p>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                  </svg>
                </div>
                <p className='font-bold text-2xl'>$42,300</p>
                <div className='flex justify-between items-center'>
                  <p className='text-sm font-semibold'>Rolf Inc.</p>
                  <div className='w-6 h-6 rounded-lg bg-white flex justify-center items-center hover:scale-110 transition-transform cursor-pointer'>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5 text-black">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className='flex flex-col gap-3 p-4 border-1 justify-center items-center border-gray-300 rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-white xl:col-span-1'>
                <p className='font-semibold text-sm'>Deals</p>
                <div className='h-8 w-12 text-white rounded-xl bg-gray-300 flex justify-center items-center font-semibold'>
                  256
                </div>
                <div className='flex items-center gap-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5" />
                  </svg>
                  <p className='font-semibold text-sm'>5</p>
                </div>
              </div>
              <div className='flex flex-col gap-3 p-4 border-1 justify-center items-center border-pink-500 rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-white xl:col-span-1'>
                <p className='font-semibold text-sm'>Value</p>
                <div className='h-8 w-14 text-white rounded-xl bg-pink-500 flex justify-center items-center font-semibold'>
                  528k
                </div>
                <div className='flex items-center gap-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 18.75 7.5-7.5 7.5 7.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 7.5-7.5 7.5 7.5" />
                  </svg>
                  <p className='font-semibold text-sm'>7.9%</p>
                </div>
              </div>
              <div className='flex flex-col gap-3 p-4 border-1 justify-center items-center border-gray-300 rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-white xl:col-span-1'>
                <p className='font-semibold text-sm'>Win rate</p>
                <div className='h-8 w-12 text-white rounded-xl bg-gray-300 flex justify-center items-center font-semibold'>
                  44%
                </div>
                <div className='flex items-center gap-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 18.75 7.5-7.5 7.5 7.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 7.5-7.5 7.5 7.5" />
                  </svg>
                  <p className='font-semibold text-sm'>1.2%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='mt-5 flex flex-col lg:flex-row gap-3'>
        <div className='px-2 min-h-12 md:w-[90%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 rounded-4xl lg:bg-gray-100 bg-white gap-3 items-center'>
          <div className='min-w-44 flex px-3 py-2 items-center gap-2 bg-white rounded-4xl shadow-md justify-between'>
            <div className='flex gap-3'>
              <img className="h-6 w-6 rounded-full" src="/image1.png" alt="" />
              <p className='font-semibold text-sm'>$209,633</p>
            </div>
            <p className='text-gray-400 font-semibold text-sm ml-2'>39.63%</p>
          </div>

          <div className='min-w-44 flex px-3 py-2 items-center gap-2 bg-white rounded-4xl shadow-md justify-between'>
            <div className='flex gap-3'>
              <img className="h-6 w-6 rounded-full" src="/image3.png" alt="" />
              <p className='font-semibold text-sm'>$156,841</p>
            </div>
            <p className='text-gray-400 font-semibold text-sm ml-2'>29.65%</p>
          </div>

          <div className='min-w-44 flex px-3 py-2 items-center gap-2 bg-white rounded-4xl shadow-md justify-between'>
            <div className='flex gap-3'>
              <img className="h-6 w-6 rounded-full" src="/image2.png" alt="" />
              <p className='font-semibold text-sm'>$117,115</p>
            </div>
            <p className='text-gray-400 font-semibold text-sm ml-2'>22.14%</p>
          </div>

          <div className='min-w-44 flex px-3 py-2 items-center gap-2 bg-white rounded-4xl shadow-md justify-between'>
            <div className='flex gap-3'>
              <div className='h-6 w-6 rounded-full bg-black text-white flex font-semibold text-xs justify-center items-center'>
                C
              </div>
              <p className='font-semibold text-sm'>$45,386</p>
            </div>
            <p className='text-gray-400 font-semibold text-sm ml-2'>8.58%</p>
          </div>
        </div>
        <button className='px-6 cursor-pointer py-2 bg-black text-white font-semibold rounded-4xl hover:bg-gray-800 transition-colors'>
            Details
          </button>
      </div>
    </div>
  )
}

export default Report