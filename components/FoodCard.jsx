import React from 'react'
import Image from 'next/image';

const FoodCard = () => {
  return (
    <div className='bg-white w-70 flex flex-col justify-center items-center py-4 shadow-md rounded-lg
    gap-4 h-72 p-4'>
        <Image
         src = "/OSK.jpeg" alt="Jollof Rice with Chicken" width= {100} height={100} 
        className="w-30 h-30 rounded-full"/>

         <h2 className='font-bold'>Jollof Rice with Chicken </h2>
         <h2 className='text-amber-400'>₵30</h2>
        </div>
       
  )
}

export default FoodCard;