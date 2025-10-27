import React from 'react'
import FaqCard from './utils/FaqCard'

const Faq = () => {
  return (
    <section className='feature px-5 w-full lg:px-16 py-10 bg-blue-400/10'>
        <div className="bg-white text-black mt-[34vh] md:mt-[0vh]">
            <div className="flex flex-col space-y-16  items-center h-auto p-16 lg:h-[80vh]">
            <div className=" Heading_part text-center">
          <h2 className="font-extrabold font-[font4] text-4xl">
            Frequently Asked Question
          </h2>
          <p className="text-gray-600 mt-3">
            Lorem ipsum dolor sit, amet consectetur adipisicing.
          </p>
            </div>
               <div className="flex flex-col items-start justify-center space-y-5 w-md p-2 md:w-md lg:w-dvh">
              <FaqCard/>
              <FaqCard/>
              <FaqCard/>
              <FaqCard/>
               </div>
            </div>
        </div>

    </section>
  )
}

export default Faq