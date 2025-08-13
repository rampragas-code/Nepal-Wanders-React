import React from 'react'

const Navbar = () => {
  return (
    <>
     {/* Nav Bar Start */}
<nav className="hero relative">
  <div className="flex justify-between items-center container mx-auto p-4">
    <div>
      <img className="h-[80px]" src="https://nepalwanders.com/wp-content/themes/nepalwanders/img/logo1.png" alt />
    </div>
    <div>
      <ul className="flex gap-4 text-white font-bold text-[17px]">
        <li><a href>HOME</a></li>
        <li><a href>TREK</a></li>
        <li><a href>TOUR</a></li>
        <li><a href>ABOUT</a></li>
        <li><a href>TRAVEL GUIDE</a></li>
        <li><a href>CONTACT US</a></li>
      </ul>
    </div>
  </div>
</nav>

    </>
  )
}

export default Navbar
