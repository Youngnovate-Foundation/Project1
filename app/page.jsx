import FoodCard from '@/components/FoodCard'
import Modal from '@/components/Modal'
import React from 'react'

const page = () => {
  return (
    <section className='my-4 mx-12 grid grid-cols-4 min-h-screen'>
      <FoodCard />
      <FoodCard />
      <FoodCard />
      <FoodCard />
      <Modal />

      </section>
  )
}

export default page