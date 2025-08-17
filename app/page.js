import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <>
      <div className=" py-10">
        <div className="container  flex justify-center">
          <h1 className="font-bold text-3xl text-white">Buy Me a Chai</h1>
        </div>
        <p className="text-white text-center text-sm">A crowdfunding platform for creators.Get funded by your fans and followers.start now!</p>
        <div className="button flex justify-center py-2">
           <Link href={"/login"}>
          <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Start Here
            </span>
          </button>
           </Link>
            <Link href="/about">
          <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Read More
            </span>
          </button>
            </Link>
        </div>
      </div>
      <div>
        <hr className="h-px my-5 bg-gray-200 border-0 dark:bg-gray-700"></hr>
      </div>
      <div>
        <h2 className="text-center text-xl font-bold text-white">Your fans can buy you a chai</h2>
      </div>
      <div className="homeicon flex justify-center gap-30 py-4">
        <div className="className flex flex-col text-center items-center">
          <span className="w-20 bg-slate-300 rounded-full "><img className="py-2 px-2" src="/man.gif" alt="" /></span>
          <h1 className="font-bold text-white">Fund Yourself</h1>
          <p className="text-white">Your fans are available to help you</p>
        </div>

        <div className="className flex flex-col text-center items-center">
          <span className="w-20 bg-slate-300 rounded-full "><img className="py-2 px-2" src="/coin.gif" alt="" /></span>
          <h1 className="font-bold text-white">Fund Yourself</h1>
          <p className="text-white">Your fans are available to help you</p>
        </div>

        <div className="className flex flex-col text-center items-center">
          <span className="w-20 bg-slate-300 rounded-full "><img className="py-2 px-2" src="/group.gif" alt="" /></span>
          <h1 className="font-bold text-white">Fund Yourself</h1>
          <p className="text-white">Your fans are available to help you</p>
        </div>
      </div>
      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-center mb-14">Learn more about us</h2>
        {/* Responsive youtube embed  */}
        <div className="w-[90%] h-[40vh] md:w-[50%] md:h-[40vh] lg:w-[50%] lg:h-[40vh] xl:w-[50%] xl:h-[40vh]">
          <iframe className="w-full h-full"  src="https://www.youtube.com/embed/8-EyxMuvE9A" title="How Does Crowdfunding Work in 2025?" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen> </iframe>

          </div>
      
      </div>
      
       
    </>
  );
}
