import clientPromise from "@/lib/mongodb";
import Link from "next/link";
import { notFound } from "next/navigation";


export default async function Page({ params }) {
  const { handle } = await params;

  const client = await clientPromise;
  const db = client.db("bittree");
  const collection = db.collection("links")

  const item = await collection.findOne({handle:handle})
  
  if(!item){
    notFound()
  }
  
  return (
    //   return <div className="text-black">My Post: {handle}</div>
    <div className="bg-purple-300 min-h-screen flex flex-col items-center pt-5">
      <img
        className="h-32 w-32 rounded-full border-2 border-gray-800"
        src={item.pic}
        alt="profile img"
      />

      <span className="text-center mt-2 font-bold">@{item.handle}</span>

      <p className="text-center max-w-2xl mt-2 px-4">
        {item.des}
      </p>

      {/* Links Section */}
      <div className="links flex flex-col items-center mt-6 w-full">

        
          {item.links.map((item, index) => {
            return (
            <Link key={index} href={item.link}>
              <div className="bg-purple-100 py-4 shadow-lg px-2 min-w-96 flex justify-center rounded-md my-3">
                {item.linktext}
              </div>
            </Link>
            )})}


      </div>
    </div>
  );
}
