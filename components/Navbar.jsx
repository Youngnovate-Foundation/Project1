import Link from "next/link"
import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-between shadow-md bg-gradient-to-br from-amber-400 to-pink-500 py-1 px-4">
        <div className="text-3xl font-bold italic  mt-4 mb-4">
            G's<span className="text-blue-400 text-4xl underline">Kitchen</span>
            </div>

       
       
       <div className= "flex gap-6 font-bold mt-7 mb-7 text-lg">
        <Link href=""> All </Link>
        <Link href=""> Rice </Link>
        <Link href=""> Soup Food </Link>
        <Link href=""> Burger </Link>
       </div>
    </nav>

  )
}
export default Navbar