"use client"
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function Home() {
  const [text, settext] = useState("")
  const router = useRouter()
  const createtree  = () => {
    router.push(`/generate?handle=${text}`)
  }
  
  return (
    <main>
      <section className="bg-[#244f1a] min-h-screen flex justify-center items-center">
        <div className="grid grid-cols-2 h-screen w-full">
          <div className=" flex justify-center items-center text-yellow-400">
            <div className="ml-16 flex flex-col ">
              <p className="text-7xl font-extrabold mt-50">
                A link in bio built{" "}
              </p>
              <p className="text-7xl font-extrabold mt-2">for you.</p>
              <p className=" text-2xl mt-10">
                Join 70M+ people using Linktree for their link in bio. One link
                to help you share everything you create, curate and sell from
                your Instagram, TikTok, Twitter, YouTube and other social media
                profiles.
              </p>
              <div className="flex items-center gap-4 py-6 rounded-xl w-fit">
                {/* Input Box */}
                <div className="flex items-center bg-gray-200 px-5 py-4 rounded-xl w-[320px]">
                  <span className="text-gray-600 mr-1">linktr.ee/</span>
                  <input
                    onChange={(e) => settext(e.target.value)}
                    value={text}
                    type="text"
                    placeholder="yourname"
                    className="bg-transparent outline-none flex-1 text-black placeholder-gray-400"
                  />
                </div>

                {/* Button */}
                <button onClick={()=> createtree()} className="bg-[#e9c0ea] text-black px-8 py-4 rounded-full font-medium hover:bg-[#be95be] transition">
                  Get started for free
                </button>
              </div>
            </div>
          </div>
          <div className=" flex justify-center items-center">
            <img src="home.png" alt="hero image" />
          </div>
        </div>
      </section>


      <section className="bg-blue-500 min-h-screen">
        later section
      </section>
    </main>
  );
}
