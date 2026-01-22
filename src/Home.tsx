import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { ScrollArea } from "./components/ui/scroll-area";

function Home() {
  const [showData, setShowData] = useState();

  const fetchData = async () => {
    const res = await fetch("http://localhost:3001/blogs");
    if (!res.ok) {
      throw new Error("Failed to fetch");
    }
    return res.json();
  };
  const { data, isLoading, error } = useQuery({
    queryKey: ["blog"],
    queryFn: fetchData,
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error fetching data</h2>;

  function timeAgo(dateString: string): string {
    const pastTime = new Date(dateString).getTime();
    const currentTime = Date.now();

    let diffSeconds = Math.floor((currentTime - pastTime) / 1000);

    // ⛔ future date fix
    if (diffSeconds < 0) return "just now";

    if (diffSeconds < 60) {
      return `${diffSeconds} second${diffSeconds !== 1 ? "s" : ""} ago`;
    }

    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) {
      return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
    }

    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
    }

    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
  }
  function calculateReadTime(
    text: string,
    wordsPerMinute: number = 200
  ): string {
    const words = text.trim().split(/\s+/).length;

    const minutes = Math.ceil(words / wordsPerMinute);

    return `${minutes} mins`;
  }
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };
  
  return (
    <div className="bg-gray-100 min-h-screen  ">
      <h3 className="p-5 mt-[10px] m-3  text-xl font-bold">Latest Articles</h3>
      <div className="flex flex-col md:flex-row gap-5">

      <ScrollArea className="h-[70vh] p-2 overflow-x-hidden">
        <div className="flex-1">
     
          {data?.map((blog: any) => (
            <div
              key={blog.id}
              className="bg-white text-black w-[360px] h-[150px]  grid  grid-cols-1 
              cursor-pointer p-4 rounded-2xl m-7 
            
             
              hover:border-l-4 hover:border-blue-700 "
              onClick={() => setShowData(blog)}
            >
              <div className="flex gap-20">
                <h4 className="text-gray-500 text-sm ">
                  {blog.category.join(" , ")}
                </h4>
                <p className="text-gray-400">{timeAgo(blog.date)}</p>
              </div>
              <h2 className="text-xl font-bold  ">{blog.title}</h2>
              <p className="text-gray-400 ">{blog.description}</p>
            </div>
          ))}
        </div>
        </ScrollArea>
        <div className="flex-2 flex-col bg-white  m-4   rounded-2xl shadow">
          {showData ? (
            <>
              <img
                src={showData.coverImage}
                alt={showData.title}
                className="w-full object-cover rounded-2xl  h-[400px]"
              />
              <h4 className="m-3 p-3 text-indigo-600 font-bold">
                {showData.category.join(",")}
              </h4>
              <h2 className="m-3 p-2 text-5xl font-extrabold">
                {showData.title}
              </h2>
              <div className="bg-gray-100 border border-gray-200  w-[550px] h-[65px] p-3  rounded-xl ml-80 flex gap-24 ">
                <div>
                  <h4 className="uppercase text-gray-400 font-medium">category</h4>
                  <h4 className="text-sm">
                    {showData.category.join(" & ")}
                  </h4>
                </div>
                <div>
                  <h4 className="uppercase text-gray-400 font-medium">Read Time</h4>
                  <p className="text-sm">
                    {calculateReadTime(showData.content)}
                  </p>
                </div>
                <div>
                <h4 className="uppercase text-gray-400 font-medium">Date</h4>
                <p className="text-sm">{formatDate(showData.date)}</p>
                </div>
           
              </div>
              <p className="m-4 p-4 text-lg">{showData.description}</p>
              <p className="m-4 p-4 text-lg">{showData.content}</p>
            </>
          ) : (
            <p className="text-gray-400 text-center mt-20">
              Click on an article to view details
            </p>
          )}  
        </div>

       
         
      </div>
    </div>
  );
}

export default Home;
