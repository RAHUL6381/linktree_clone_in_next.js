"use client";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useSearchParams } from 'next/navigation';

const page = () => {
  const searchParams = useSearchParams()

  const [links, setlinks] = useState([{ linktext: "", link: "" }]);
  const [handle, sethandle] = useState(searchParams.get("handle") || "");
  const [pic, setpic] = useState("");
  const [des, setdes] = useState("");

  const handleChange = (index, link, linktext) => {
    setlinks((initiallinks) => {
      return initiallinks.map((item, inde) => {
        if (index == inde) {
          return { link, linktext };
        } else {
          return item;
        }
      });
    });
  };

  const addLink = async (handle, linktext, link) => {
    setlinks(links.concat([{ link: "", linktext: "" }]));
  };
  // fetch----------------------------------------------

  const submithandler = async (handle, links, pic, des) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      links: links,
      handle: handle,
      pic: pic,
      des: des
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions);
    const result = await r.json();
    console.log("result.success", result.success);
    if (result.success == true) {
      toast.success(result.message);
      setlinks([{ linktext: "", link: "" }]);
      sethandle("");
      setpic("");
    } else {
      toast.error(result.message);
    }
  };

  // ---------------------------------------------------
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
                  onChange={(e) => sethandle(e.target.value)}
                  value={handle}
                />
              </div>

              <div className="mb-6">
                <p className="font-semibold mb-2">Step 2: Add Links</p>
                {/* map  ---------------------------------------------------------------- */}
                {links &&
                  links.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="flex gap-3 items-center my-1.5"
                        >
                        <input
                          type="text"
                          placeholder="Enter link text"
                          className="bg-gray-200 px-4 py-2 rounded-full outline-none w-40"
                          onChange={(e) =>
                            handleChange(index, item.link, e.target.value)
                          }
                          value={item.linktext}
                        />
                        <input
                          type="text"
                          placeholder="Enter link"
                          className="bg-gray-200 px-4 py-2 rounded-full outline-none  w-40"
                          onChange={(e) =>
                            handleChange(index, e.target.value, item.linktext)
                          }
                          value={item.link}
                        />

                      </div>
                    );
                  })}
                {/* map  ---------------------------------------------------------------- */}

                <button
                  onClick={() => addLink()}
                  className="bg-gray-700 text-white px-3 py-1.5 rounded-full mt-3.5"
                >
                  + Add Link
                </button>
              </div>

              <div>
                <p className="font-semibold mb-2">
                  Step 3: Add Picture and Description
                </p>

                <input
                  type="text"
                  placeholder="Enter link to your Picture"
                  className="bg-gray-200 px-4 py-2 rounded-full outline-none w-62.5 my-1"
                  onChange={(e) => setpic(e.target.value)}
                  value={pic}
                />

                <input
                  type="text"
                  placeholder="Enter Description"
                  className="bg-gray-200 px-4 py-2 rounded-full outline-none w-62.5 my-1"
                  onChange={(e) => setdes(e.target.value)}
                  value={des}
                />
              </div>
              <button
                disabled={pic == "" || handle=="" || links[0].linktext == ""}
                onClick={() => submithandler(handle, links, pic, des)}
                className="disabled:bg-gray-500 bg-gray-900 text-white px-4 py-1.5 rounded-full mt-3.5"
              >
                Create your BitTree
              </button>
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
