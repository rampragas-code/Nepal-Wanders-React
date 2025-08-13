import React from 'react'

function Hero() {
  return (
    <>
      <section>
      {/* How to Center Text Vertically and Horizontally in Tailwind CSS */}
{/* Text In Center of Img  Start*/}
<div className="text-white text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
  <h1 className="text-[52px] text-[#ff9f1c] font-semibold">
    Where your journey begins.
  </h1>
  <p className="text-[18px]">
    Discover your next great adventure, become an explorer to get started!
  </p>
</div>
{/* Text In Center of Img End */}

      </section>
    </>
  )
}

export default Hero
