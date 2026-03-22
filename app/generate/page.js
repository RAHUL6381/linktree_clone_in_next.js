import React from "react";

const page = () => {
  return (
    <div>
      <section className="bg-[#e9c0ea] min-h-screen flex justify-center items-center">
        <div className="grid grid-cols-2 h-screen w-full">
          <div className="min-h-screen flex items-center justify-center p-10">
            <div className="w-full max-w-md">
              <h1 className="text-3xl font-bold mb-6">Create your Bittree</h1>

              <div className="mb-6">
                <p className="font-semibold mb-2">Step 1: Claim your Handle</p>
                <input
                  type="text"
                  placeholder="choose your handler"
                  className="bg-gray-200 px-4 py-2 rounded-full w-62.5 outline-none"
                />
              </div>

              <div className="mb-6">
                <p className="font-semibold mb-2">Step 2: Add Links</p>

                <div className="flex gap-3 items-center">
                  <input
                    type="text"
                    placeholder="Enter link text"
                    className="bg-gray-200 px-4 py-2 rounded-full outline-none w-40"
                  />

                  <input
                    type="text"
                    placeholder="Enter link"
                    className="bg-gray-200 px-4 py-2 rounded-full outline-none  w-40"
                  />

                  <button className="bg-black text-white px-4 py-2 rounded-full">
                    Add Link
                  </button>
                </div>
              </div>

              <div>
                <p className="font-semibold mb-2">
                  Step 3: Add Picture and Finalize
                </p>

                <input
                  type="text"
                  placeholder="Enter link to your Picture"
                  className="bg-gray-200 px-4 py-2 rounded-full outline-none w-62.5"
                />
              </div>
            </div>
          </div>

          <div className=" flex justify-start items-center max-h-screen overflow-hidden">
            <img className="w-[60%]" src="generate.png" alt="hero image" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
