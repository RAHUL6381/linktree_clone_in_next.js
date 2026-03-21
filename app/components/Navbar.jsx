import React from 'react'

const Navbar = () => {
  return (
 Navbar
    <div className=' flex justify-center absolute top-15 left-22 rounded-full text-black'>
      <div className='bg-white flex justify-between items-center w-[90vw] px-7 py-4 rounded-full'>

        <img loading="eager" src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg" alt="" className="nav-desktop-logo h-5 " __cpp="1"></img>

        <ul className='flex gap-7 w-[61%]'>
            <li>Products</li>
            <li>Templates</li>
            <li>Marketplace</li>
            <li>Learn</li>
            <li>Pricing</li>
        </ul>

        <div>
            <button className='bg-gray-200 px-5 py-3 rounded-md mr-2'>Log in</button>
            <button className='bg-green-950 text-white px-5 py-3 rounded-3xl'>Sign up free</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
