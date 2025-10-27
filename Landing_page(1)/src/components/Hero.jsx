import React from 'react'

const Hero = () => {
  return (
    <section className="px-5 w-full lg:px-16 py-10 bg-blue-400/10 min-h-[55vh]">
    <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
      
      {/* Left Content */}
      <div className="w-full lg:w-[55%]">
        <div className="flex flex-col text-center lg:text-left tracking-tight space-y-5">
          <h1 className="mt-12 max-w-xl lg:max-w-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text font-[font5] text-4xl sm:text-5xl lg:text-7xl font-bold">
            Create & Share <span className="block">Quizzes in Minutes</span>
          </h1>
          <p className="max-w-lg lg:max-w-md mx-auto lg:mx-0 text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat mollitia esse! 
            Tempore modi earum aperiam, sunt sapiente esse, cupiditate hic eos reprehenderit minus sequi ea!
          </p>
          <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
            <button className="cursor-pointer px-8 py-3 lg:px-9 lg:py-3 text-white rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 shadow-md hover:scale-105 transition">
              Start Creating Free
            </button>
            <button className="cursor-pointer px-6 py-3 border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition">
              See Features
            </button>
          </div>
        </div>
      </div>
  
      {/* Right Content */}
              <div className="w-full lg:w-[40%] flex items-center justify-center relative mt-12 lg:mt-0">
                  {/* Background rotated box */}
                  <div className="bg-blue-300 w-64 h-80 sm:w-72 sm:h-96 md:w-64 md:h-80 lg:w-64 lg:h-80 rounded-3xl rotate-12"></div>

                  {/* Foreground rotated box */}
                  {/* Foreground rotated box */}

                  <div className="absolute top-2 w-72 h-96 sm:w-80 sm:h-[28rem] md:w-64 md:h-80 lg:w-72 lg:h-96 rounded-3xl bg-white border-2 border-black z-10 -rotate-6 shadow-xl flex items-center justify-center overflow-hidden"></div>
              </div>
          </div>
  </section>
  
  )
}

export default Hero