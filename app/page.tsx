"use client";
import { BsTwitterX } from "react-icons/bs";
import { GoHome, GoPeople } from "react-icons/go";
import { FiSearch } from "react-icons/fi";
import { IoNotificationsOutline } from "react-icons/io5";
import { SlUserFollow } from "react-icons/sl";
import { MdOutlineMail, MdOutlineMoreHoriz  } from "react-icons/md";
import { SiSaturn } from "react-icons/si";
import { FaRegUser } from "react-icons/fa6";
import { CiCircleMore } from "react-icons/ci";
import Image from "next/image";
import { GoogleLogin } from "@react-oauth/google";

interface XSidebarButtons {
  title: string;
  icon: React.ReactNode;
}
const sidebarButtons: XSidebarButtons[] = [
  {
    title: "Home",
    icon: <GoHome />,
  },
  {
    title: "Explore",
    icon: <FiSearch />,
  },
  {
    title: "Notifications",
    icon: <IoNotificationsOutline />,
  },
  {
    title: "Follow",
    icon: <SlUserFollow />,
  },
  {
    title: "Chat",
    icon: <MdOutlineMail />,
  },
  {
    title: "Grok",
    icon: <SiSaturn />,
  },
  {
    title: "Communities",
    icon: <GoPeople />,
  },
  {
    title: "Profile",
    icon: <FaRegUser />,
  },
  {
    title: "More",
    icon: <CiCircleMore />,
  },
];

export default function Home() {
  return (
    <div className="grid grid-cols-12 h-screen w-screen pl-40 pr-40">
      <div className="col-span-3 flex flex-col justify-start pt-2">
        <div className="text-2xl hover:bg-gray-800 p-3 rounded-full hover:cursor-pointer transition-all h-fit w-fit mb-2">
          <BsTwitterX />
        </div>
        <div>
          <ul>
            {sidebarButtons.map((items) => (
              <li
                key={items.title}
                className="text-xl font-normal flex flex-row gap-5 items-center px-4 py-2 w-fit rounded-4xl hover:cursor-pointer hover:bg-gray-800 transition-all mt-1"
              >
                <span>{items.icon}</span>
                <span>{items.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col flex-1 mt-4">
          <div>
            <button className="bg-white px-25 py-3 rounded-full text-black font-semibold hover:cursor-pointer hover:opacity-90 transition-all">
              Post
            </button>
          </div>
          <div className="flex flex-row items-center justfiy-center gap-5 hover:cursor-pointer hover:bg-gray-800 h-fit w-fit px-4 py-2 rounded-full mt-auto mb-4">
            <div className="rounded-full ">
              <Image
                src="/nantwt.jpg"
                height={40}
                width={40}
                alt="Nandalal"
                className="rounded-full"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-md font-medium text-white">Nandalal Shukla</h1>{" "}
              <p className="text-gray-600 text-sm ">@nandalal_shukla</p>
            </div>
            <div className="pl-2">
              <MdOutlineMoreHoriz />
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-6 border-r-[1px] border-l-[1px] border-gray-700"></div>
      <div className="col-span-3">
        <GoogleLogin onSuccess={(cred)=>console.log(cred)}/>
      </div>
    </div>
  );
}
