import React from 'react'
import { servicesData } from '../utils/constants'

export default function Services() {
  return (
    <div id="services" className=" font-quicksand text-center py-10  mt-[20px] md:mt-[-70px] mb-[-50px]">
      <h1 className="text-4xl md:text-5xl font-semibold mt-[60px]  mb-[20px] md:mb-[40px] tracking-widest">SERVICES</h1>

      {/* simple service card */}
      {/* <div className="w-80 sm:w-[80vw]  border-2 border-gray-500 rounded-2xl p-4 mx-auto bg-gradient-to-br from-gray-100 via-green-200 to-gray-100  shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
        <p className=' text-xl sm:text-2xl font-bold m-4'>For all M.pharma, B.pharma, Pharm D, Ph.D, Nursing, Physiotherapy students </p>
        <p className=' text-base sm:text-xl '>Anyone need help in synopsis, thesis writing, project, customized research or review article or presentation form thesis, Data Collection, Protocol Preparation, Plagarism Checking, Statistical Analysis, PPT Preparation, Poster Preperation, Assignment Preperation, Notes for All Subjects, Resume writing?
        </p>
        <p className=' text-base sm:text-xl font-bold m-2'>* Plagrism Checking and Removing at Very Low Prices *</p>
      </div>  */}

      {/* multiple small service cards */}
      <div className='flex gap-4 md:gap-8 flex-wrap justify-center'> 
          {servicesData.map(({imgsrc,name})=>{
          return  <div className="service-card w-28 h-28  md:w-52 md:h-52 md:p-2 text-center  border-2 rounded-xl border-black dark:border-gray-500 shadow-sm hover:shadow-lg hover:-translate-y-1  transition-all duration-500 ease-in-out">
                     <img  className="rounded-xl h-[70%] w-full md:mx-auto dark:opacity-90" src={imgsrc} alt="" />
                     <p className=' text-[10px] leading-3 md:text-xl font-semibold mt-1 md:mt-2 '> {name} </p>
                  </div>
          })}
      </div>

    </div>
  )
}
