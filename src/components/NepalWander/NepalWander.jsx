import React from "react";
import Heading from "../Heading/Heading";
 
function NepalWander() {
  return (
    <div>
      <section className="bg-[#f5f5f5] py-10">
        <div className="container mx-auto text-center">
          <div className="">

            {/* Props ko concept garda hamile file ko name call garne ani topic pass garne */}
            <Heading
              heading="Welcome to Nepal wanders!"
              paragraph="We manage and you travel easy – that’s the motto of our company. Connect with us and we will do the rest. The responsibility is huge and we are here to make sure even the miniscule is served without any reluctance."
                  button="LEARN MORE"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default NepalWander;
