import React from 'react'

function Footer() {
  return (
    <>
      {/* Footer Start Here */}
<footer className="bg-black text-white py-4">
  <div className="container mx-auto">
    <div className="grid grid-cols-4 py-20 text-[18px]">
      <div className>
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
      </div>
      <div className="text-center">
        <ul>
          <li />
          <li>All day every day:</li>
          <li>info@nepalwanders.com</li>
        </ul>
      </div>
      <div className="text-center">
        <ul>
          <li>Home</li>
          <li>Saraswatinagar, Bouddha – 6, Kathmandu</li>
          <li>+977-9841708209,977-9841255236</li>
        </ul>
      </div>
      <div className>
        <ul>
          <li />
          <li />
          <li />
          <li />
        </ul>
      </div>
    </div>
  </div>
  <hr />
  <p className="text-center text-[18px] py-5">
    ©copyright | Nepalwanders 2023 .all right Reserved
  </p>
</footer>
{/* Footer End Here */}

    </>
  )
}

export default Footer
