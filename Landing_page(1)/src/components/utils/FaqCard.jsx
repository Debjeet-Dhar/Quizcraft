import React, { useState } from 'react'
import { GoArrowDown } from 'react-icons/go'
import { GoArrowUp } from 'react-icons/go'

const FaqCard = () => {
    const [getfaqpara, setgetfaqpara] = useState(false)
    const getfaq = () =>{
      setgetfaqpara(preq => !preq)
    }
  return (
    <div className="rounded-2xl shadow-sm px-5 py-5 w-[100%] transition hover:shadow-lg space-y-4">
   <div className="flex items-center gap-8 justify-between">
   <h1 className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, eaque.</h1>
   {getfaqpara?<GoArrowUp
   onClick={getfaq}
   className="h-5  w-5 cursor-pointer  text-blue-500" strokeWidth={1.5} />:<GoArrowDown
   onClick={getfaq}
   className="h-5  w-5 cursor-pointer text-blue-500" strokeWidth={1.5} fill=''/>}
   </div>
    {getfaqpara?<p className='text-md max-w-full text-black'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam alias saepe sit quaerat quam, illo repellat!</p>:<></>}
   </div>
  )
}

export default FaqCard