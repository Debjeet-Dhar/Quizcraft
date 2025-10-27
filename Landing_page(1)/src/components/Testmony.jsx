import React from 'react'
import UserCard from './utils/Card'

const Testmony = () => {
  return (
    <section className='px-5 w-full h-[45vh] lg:px-16 py-8 bg-blue-400/10'>
         <div className="flex flex-col space-y-5 items-center justify-center">
         <div className=" Heading part text-center">
          <h2 className="font-extrabold font-[font4] text-4xl">
            What Our Users Say
          </h2>
          <p className="text-gray-600 mt-3">
            Lorem ipsum dolor sit, amet consectetur adipisicing.
          </p>
        </div>
        <div className="grid gap-6 py-5 sm:grid-cols-1 lg:grid-cols-3 justify-items-center overflow-hidden">
         <UserCard/>
         <UserCard/>
         <UserCard/>
        </div>
      </div>
    </section>
  )
}

export default Testmony