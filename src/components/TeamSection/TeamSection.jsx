import React from 'react'

function TeamSection() {
  return (
    <>
      {/* Section Start Here */}
<section className="bg-[#f5f5f5] py-12 pb-35">
  <div className="container mx-auto text-center">
    <h3 className="py-12 text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-[40px] font-semibold">
      Professional Team
    </h3>
    <div className="grid grid-cols-3 gap-4">
      <div className>
        <img className="size-full rounded-full" src="https://nepalwanders.com/wp-content/uploads/2023/08/1-1.jpg" alt />
        <h4 className="text-[35px]">Tshering Wongdi Sherpa</h4>
      </div>
      <div className>
        <img className="size-full rounded-full" src="https://nepalwanders.com/wp-content/uploads/2023/08/IMG_4245-1.jpg" alt />
        <h4 className="text-[35px]">Gelbu Sherpa</h4>
      </div>
      <div className>
        <img className="size-full rounded-full" src="https://nepalwanders.com/wp-content/uploads/2023/08/2-1.jpg" alt />
        <h4 className="text-[35px]">Dawa Sherpa</h4>
      </div>
    </div>
  </div>
</section>
{/* Section End Here */}

    </>
  )
}

export default TeamSection
