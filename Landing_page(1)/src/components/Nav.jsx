import React from 'react'

const Nav = () => {
  return (
    <header className='px-5 lg:px-25 py-3 border-b-2 border-black/20'>
        <div className="flex items-center justify-between">
            <div className="logo">
                <h1 className='font-[font4] text-2xl leading-tight font-extrabold'>QuizCraft</h1>
            </div>
            <div className="Destop nav hidden  lg:inline-flex">
                <ul className='flex space-x-8 font-[font1] leading-tight'>
                    <li>Home</li>
                    <li>Home</li>
                    <li>Home</li>
                    <li>Home</li>
                    <li>Home</li>
                </ul>
            </div>
            <div className="CTA_btn  hidden lg:flex items-center space-x-5">
                <div className="btn px-7 py-2 text-black border-2 border-black rounded-2xl">Login</div>
                <div className="btn px-7 py-2 text-black border-2 border-black rounded-2xl">Singup</div>
            </div>
            <div className="Mobail_nav_btn flex flex-col justify-center items-center space-y-1.5 border-1 p-2 border-black lg:hidden">
                <div className="h-1 w-8 bg-black"></div>
                <div className="h-1 w-8 bg-black"></div>
                <div className="h-1 w-8 bg-black"></div>
            </div>
        </div>
    </header>
  )
}

export default Nav