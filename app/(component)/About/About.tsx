"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ShowCV from "./partials/ShowCV";
import { Button } from "@headlessui/react";
import { TbFileCv } from "react-icons/tb";
export default function About() {
  const myData = [
    { title: "Name", obj: "Abdelrahman Mamdouh Mohamed" },
    { title: "Date Of Birth", obj: "16-10-2001" },
    { title: "Nationality", obj: "Egyptian" },
    { title: "Location", obj: "Cairo, Egypt" },
    { title: "Phone", obj: "+201553739206 " },
    { title: "Email", obj: "abdelrahman.mamdouh.161020@gmail.com" },
  ];
  let [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="pt-28 pb-10 bg-gray-900" id="About">
        <div className="container px-8 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-10">
            <div className="w-full flex justify-center lg:justify-end">
              <Image
                src={"/photo_2024-08-12_15-29-43.jpg"}
                width={1000}
                height={1000}
                alt=""
                className="w-1/2 rounded-lg"
                loading="lazy"
              />
            </div>
            <div className="w-full text-white flex flex-col lg:items-start text-center lg:text-start gap-5">
              <h1 className="text-2xl font-bold text-sky-400">ABOUT ME</h1>
              <p className="text-lg font-medium">
                I&apos;m a Full-Stack Developer with 3 years of React and 2 years of
                Node.js experience. I currently work remotely with Wingital
                (Oman), where I build a multi-tenant ERP on Next.js and NestJS
                and an e-commerce platform on React and Express.
              </p>
              <p className="text-base font-normal text-gray-200">
                Before that, I worked remotely with SustainGRC in the UK on an
                ESG platform, contributed to a school platform with IVY STEM,
                and shipped freelance full-stack projects — with interfaces that
                work seamlessly in both Arabic (RTL) and English.
              </p>
              {myData.map((item, idx) => (
                <h1
                  className="text-sky-400 text-xl font-semibold text-start"
                  key={idx}
                >
                  {item.title} :
                  <span className="text-white text-base md:text-lg font-normal ms-2">
                    {item.obj}
                  </span>
                </h1>
              ))}
            </div>
          </div>

          <div className="mt-10 grid">
            <h1 className="text-2xl font-bold text-sky-400 text-center">
              EDUCATION
            </h1>
            {/* <h2 className="text-sky-400 text-xl font-semibold text-start">
              BACHELOR DIGREE{" "}
            </h2> */}
            <p className="text-white text-base md:text-lg font-normal text-center mt-3">
              BACHELOR DIGREE of Computer information and AI, Major in Computer
              Science, Modern University for Information and Technology- MTI
              University.
            </p>
          </div>
          <div className="mt-10 grid">
            <h1 className="text-2xl font-bold text-sky-400 text-center">
              Military Service | Egypt 04/2025 – 06/2026
            </h1>
            {/* <h2 className="text-sky-400 text-xl font-semibold text-start">
              BACHELOR DIGREE{" "}
            </h2> */}
            <p className="text-white text-base md:text-lg font-normal text-center mt-3">
              Completed mandatory military service with a &quot;Good Role Model&quot; distinction.
            </p>
          </div>
          <div className="mt-12">
            <h1 className="text-center text-sky-400 text-3xl font-bold mb-3">
              MORE ABOUT ME
            </h1>
            <hr className="bg-sky-400 h-1 border-0" />
            <div className="flex justify-around mt-5">
              <Link
                target="_blank"
                href={"https://github.com/Abdelrahman-Mamdouh16"}
                className="group rounded-full bg-inherit p-2  outline outline-sky-400 hover:outline-sky-500"
              >
                <FaGithub className="h-8 w-8 text-sky-400 group-hover:text-sky-500" />
              </Link>
              <Link
                href={"https://www.linkedin.com/in/abdelrahman-mamdouh161020/"}
                className="group rounded-full bg-inherit text-gray-400 hover:text-white p-2  
                outline outline-sky-400 hover:outline-sky-500"
                target="_blank"
              >
                <FaLinkedin className="h-8 w-8 text-sky-400 group-hover:text-sky-500" />
              </Link>
              <Button
                // href={"https://www.linkedin.com/in/abdelrahman-mamdouh161020/"}
                className="group rounded-full bg-inherit text-gray-400 hover:text-white p-2  
                outline outline-sky-400 hover:outline-sky-500"
                onClick={() => setIsOpen(true)}
              >
                <TbFileCv className="h-8 w-8 text-sky-400 group-hover:text-sky-500" />
              </Button>
            </div>
            <ShowCV setIsOpen={setIsOpen} isOpen={isOpen} />
          </div>
        </div>
      </div>
    </>
  );
}
