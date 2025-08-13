import React from 'react'

function GridSection() {
  return (
    <>
      {/* Grid Image Layout Start */}
<section className="py-10">
  <div className="container text-center mx-auto">
    <h3 className="font-semibold text-[30px]">Wanders Signatures</h3>
    <p className="text-[18px] text-[#5a564f] py-3">
      Despite many destinations and trails, the best of Nepal among the good
      ones are selected here – on the basis of Popularity and the Most
      Wandered
    </p>
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-2">
        <div className="relative">
          <img className="size-full h-[230px]" src="https://nepalwanders.com/wp-content/uploads/2023/08/mteverf-1.jpg" alt />
          <h4 className="absolute bottom-[6px] text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-white font-semibold text-[20px] left-1/2 transform -translate-x-1/2">
            Everest base camp trek
          </h4>
        </div>
      </div>
      <div className="relative">
        <div className>
          <img className="size-full h-[230px]" src="https://nepalwanders.com/wp-content/uploads/2023/08/Pokharabeauty-1.jpg" alt />
          <h4 className="absolute bottom-[6px] text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-white font-semibold text-[20px] left-1/2 transform -translate-x-1/2">
            Nepals Golden Triangle tour
          </h4>
        </div>
      </div>
      <div className="relative">
        <div className>
          <img className="size-full h-[230px]" src="https://nepalwanders.com/wp-content/uploads/2023/08/Untitleddolpo-1.jpg" alt />
          <h4 className="absolute bottom-[6px] text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-white font-semibold text-[20px] left-1/2 transform -translate-x-1/2">
            Upper dolpo trek
          </h4>
        </div>
      </div>
      <div className="relative">
        <div className>
          <img className="size-full h-[230px]" src="https://nepalwanders.com/wp-content/uploads/2023/08/manasluganesh-ght-wildlife-1-1.jpeg" alt />
          <h4 className="absolute bottom-[6px] text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-white font-semibold text-[20px] left-1/2 transform -translate-x-1/2">
            Manaslu trek
          </h4>
        </div>
      </div>
      <div className="relative">
        <div className>
          <img className="size-full h-[230px]" src="https://nepalwanders.com/wp-content/uploads/2023/08/choose-2560-1-1.jpg" alt />
          <h4 className="absolute bottom-[6px] text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-white font-semibold text-[20px] left-1/2 transform -translate-x-1/2">
            Everest High Passes Trek
          </h4>
        </div>
      </div>
      <div className="relative">
        <div className>
          <img className="size-full h-[230px]" src="https://nepalwanders.com/wp-content/uploads/2023/08/mardihimalannapurnanew-1.jpg" alt />
          <h4 className="absolute bottom-[6px] text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-white font-semibold text-[20px] left-1/2 transform -translate-x-1/2">
            Mardi Himal trek
          </h4>
        </div>
      </div>
      <div className="relative col-span-2">
        <div className>
          <img className="size-full h-[230px]" src="https://nepalwanders.com/wp-content/uploads/2023/08/gauri-shanker-rolwaling-langtang-helambu-1.jpg" alt />
          <h4 className="absolute bottom-[6px] text-shadow-[0_0px_4px_rgb(0_0_0_/_0.5)] text-white font-semibold text-[20px] left-1/2 transform -translate-x-1/2">
            Langtang valley trek
          </h4>
        </div>
      </div>
    </div>
  </div>
</section>
{/* Grid Image Layout End */}

    </>
  )
}

export default GridSection
