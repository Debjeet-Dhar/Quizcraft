import React from 'react'
import { BsFacebook } from 'react-icons/bs'
import { BsInstagram } from 'react-icons/bs'
import { BsTwitter } from 'react-icons/bs'
import { BsLinkedin } from 'react-icons/bs'
import Copy from './utils/Copy'

const Footer = () => {
  return (
    <footer className='relative feature px-5 w-full lg:px-16 py-10 bg-black text-white h-[55vh]'>
        <div className="mainOFFoter flex  lg:justify-between flex-col lg:flex-row">
            <div className="first flex flex-col space-y-19 justify-between">
                <div className="top flex flex-col space-y-4">
                <h1 className='font-[font4] text-2xl leading-tight font-extrabold'>QuizCraft</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis, unde.</p>
                <div className="icon flex space-x-2 items-center">
                       <BsTwitter/>
                       <BsFacebook/>
                       <BsInstagram/>
                       <BsLinkedin/>
                </div>
                </div>
                <div className="bottam flex flex-col">
                    <h1 className='font-bold mb-4'>Company</h1>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                </div>
            </div>
            <div className="absolute md:top-13 md:right-48  right-5 top-60 bottom-auto second flex items-center md:space-x-44 space-x-36">
                <div className="right1 flex flex-col">
                <h1 className='font-bold mb-4'>Company</h1>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>

                </div>
                <div className="right2 flex flex-col">
                <h1 className='font-bold mb-4'>Company</h1>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                    <p>Loremdd</p>
                </div>
            </div>
        </div>
       <Copy/>
    </footer>
  )
}

export default Footer