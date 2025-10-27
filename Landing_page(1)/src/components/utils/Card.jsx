import React from 'react'

const Card = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 max-w-sm transition hover:shadow-lg">
    <div className="flex items-start flex-col space-y-3">
     <div className=" TOP_PART flex items-center space-x-2">
       <div className="img w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
           {/* Image placeholder */}
       </div>
       <div className="names leading-5">
         <h2 className='font-bold'>Saha Sk</h2>
         <p className='text-black text-sm'>Tapan High School</p>
       </div>
     </div>
     <div className="description text-gray-600 text-sm leading-5">
       <p>"Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem quo, ad ipsa nam earum sapiente?"</p>
     </div>
     <div className="star">
       <h1 className='font-semibold text-amber-500'>star : <span>5</span></h1>
     </div>
    </div>
   </div>
  )
}

export default Card