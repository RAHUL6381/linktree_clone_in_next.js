"use client"
import React, { useState } from "react";
  import { ToastContainer, toast } from 'react-toastify';

const page = () => {
  const [link, setlink] = useState("");
  const [linktext, setlinktext] = useState("");
  const [handle, sethandle] = useState("");
  const [pic, setpic] = useState("");

  // fetch----------------------------------------------
  const addLink = async (handle,linktext,link) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      link: link,
      linktext: linktext,
      handle: handle,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions);
    const result = await r.json();
    toast(result.message)

    sethandle("")
    setlinktext("")
    
  };

  // ---------------------------------------------------
  const notify = () => toast("Wow so easy!");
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
                  onChange={e=>sethandle(e.target.value)}
                  value={handle}
                />
              </div>

              <div className="mb-6">
                <p className="font-semibold mb-2">Step 2: Add Links</p>

                <div className="flex gap-3 items-center">
                  <input
                    type="text"
                    placeholder="Enter link text"
                    className="bg-gray-200 px-4 py-2 rounded-full outline-none w-40"
                    onChange={e=>setlinktext(e.target.value)}
                  value={linktext}
                  />

                  <input
                    type="text"
                    placeholder="Enter link"
                    className="bg-gray-200 px-4 py-2 rounded-full outline-none  w-40"
                    onChange={e=>setlink(e.target.value)}
                  value={link}
                  />

                  <button onClick={()=>addLink(handle,linktext,link)} className="bg-black text-white px-4 py-2 rounded-full">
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
                  onChange={e=>setpic(e.target.value)}
                  value={pic}
                />
              </div>
            </div>
          </div>

          <div className=" flex justify-start items-center max-h-screen overflow-hidden">
            <img className="w-[60%]" src="generate.png" alt="hero image" />
          </div>
        </div>
      </section>
        <ToastContainer />
    </div>
  );
};

export default page;
