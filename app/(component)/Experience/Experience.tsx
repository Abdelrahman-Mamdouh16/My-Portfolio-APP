import React from "react";

export default function Experience() {
  return (
    <>
      <div className="pt-28 pb-10 bg-gray-800" id="Experience">
        <div className="container px-8 mx-auto">
          <h1 className="text-2xl font-bold text-sky-400 text-center mb-8">WORK EXPERIENCE</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {/* <!-- Section 1: Experience Details --> */}
            <div className="flex flex-col md:justify-center items-center mt-10">
              <div className="w-full">
                <h1 className="text-sky-400 font-bold text-lg md:text-2xl mb-3">
                  Wingital
                </h1>
                <p className="text-[#D9DCE3] mb-10">
                  Nov 2026 — Present · Full-Stack Developer (Oman · Remote).
                  Building a multi-tenant ERP (Next.js 16, NestJS 11,
                  Prisma/PostgreSQL) and the ROSETECH e-commerce platform
                  (React/Vite, Express 5, MongoDB) with bilingual Arabic/English
                  RTL interfaces.
                </p>
              </div>
              <div className="w-full">
                <h1 className="text-sky-400 font-bold text-lg md:text-2xl mb-3">
                  SustainGRC
                </h1>
                <p className="text-[#D9DCE3] mb-10">
                  2024 — 2026 · React Developer (United Kingdom · Remote).
                  Front-end development across an ESG intelligence platform
                  spanning ESG Compass Suite, LevelUp Zero Net, and GreenShield.
                </p>
              </div>
              <div className="w-full">
                <h1 className="text-sky-400 font-bold text-lg md:text-2xl mb-3">
                  IVY STEM International Schools
                </h1>
                <p className="text-[#D9DCE3] mb-10">
                  2024 · React Native Developer (Part-time · Remote).
                  Contributed to a cross-platform mobile app for a school
                  educational platform, including API integration and student
                  and teacher flows.
                </p>
              </div>
            </div>

            {/* <!-- Section 2: Timeline Indicator --> */}
            <div className="hidden md:flex justify-center">
              <div className="flex flex-col items-center">
                <div className="rounded-full p-2 border-2 border-sky-400 w-20 h-20 flex justify-center items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="3em"
                    height="3em"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#38bdf8"
                      d="m19.65 20.196l.546-.546l-1.811-1.804v-2.73h-.77v3.046zM10 7h4V5h-4zm8 15q-1.671 0-2.836-1.164T14 18q0-1.671 1.164-2.836T18 14q1.671 0 2.836 1.164T22 18q0 1.671-1.164 2.836T18 22M3 20V7h6V4h6v3h6v5.813q-.683-.413-1.448-.613Q18.787 12 18 12q-2.496 0-4.248 1.752T12 18q0 .51.086 1.01q.085.502.262.99z"
                    ></path>
                  </svg>
                </div>
                <div className="border-4 border-[#38bdf8] h-32 w-0 mx-auto"></div>
                <div className="border-2 border-[#38bdf8] h-10 w-10 rounded-full flex justify-center items-center mx-auto">
                  <div className="bg-[#38bdf8] w-5 h-5 rounded-full"></div>
                </div>
                <div className="border-4 border-[#38bdf8] h-32 w-0 mx-auto"></div>
                <div className="border-2 border-[#38bdf8] h-10 w-10 rounded-full flex justify-center items-center mx-auto">
                  <div className="bg-[#38bdf8] w-5 h-5 rounded-full"></div>
                </div>
                <div className="border-4 border-[#38bdf8] h-32 w-0 mx-auto"></div>
                <div className="bg-[#38bdf8] w-7 h-7 rounded-full mx-auto"></div>
              </div>
            </div>

            {/* <!-- Section 3: More Experience Details --> */}
            <div className="flex flex-col md:justify-center items-center mt-10">
              <div className="w-full">
                <h1 className="text-sky-400 font-bold text-lg md:text-2xl mb-3">
                  Freelance
                </h1>
                <p className="text-[#D9DCE3] mb-10">
                  2023 — 2024 · Full-Stack Developer (Egypt). Delivered
                  end-to-end web applications from e-commerce storefronts to
                  appointment booking with React, Node.js/Express, MongoDB,
                  PostgreSQL, and JWT auth.
                </p>
              </div>
              <div className="w-full">
                <h1 className="text-sky-400 font-bold text-lg md:text-2xl mb-3">
                  GamifierSA
                </h1>
                <p className="text-[#D9DCE3] mb-10">
                  May. 2024 To June · Front-end React Js Developer Intern at
                  GamifierSA Company
                </p>
              </div>
              <div className="w-full">
                <h1 className="text-sky-400 font-bold text-lg md:text-2xl mb-3">
                  Itrax Academy
                </h1>
                <p className="text-[#D9DCE3] mb-10">
                  Jan. 2020 To Mar. 2020 · Front-end Developer Intern at Itrax
                  Academy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
