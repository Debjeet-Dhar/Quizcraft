import React from 'react'
import { FaArrowRight } from 'react-icons/fa6'

const Cta = () => {
  return (
    <section className='w-full lg:px-16 py-10 px-5 bg-blue-600 h-[35vh] text-white'>
        <div className="flex items-center flex-col justify-center space-y-5  ">
          <div className="head">
              <h1 className='lg:text-3xl font-extrabold text-2xl'>Ready to Create Your First Quiz ?</h1>
        </div>
         <div className="para">
         <p className='text-gray-100 text-sm lg:text-lg text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, minima alias quidem incidunt inventore velit.</p>
         </div>
        <div className="CTA cursor-pointer">
                <div className="flex items-center justify-center space-x-3 mt-3 ">
                    <div className="px-6 py-4 border-2 border-white rounded-md flex items-center justify-center gap-3  bg-white text-blue-400 font-bold">Start Free <FaArrowRight className='w-6 h-6' strokeWidth={1.2}/></div>
                    <div className="px-10 py-4 border-2 border-white rounded-md">See Plan </div>
                </div>
        </div>
        </div>

    </section>
  )
}

export default Cta