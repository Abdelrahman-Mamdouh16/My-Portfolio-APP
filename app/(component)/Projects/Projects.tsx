import React from "react";

const project = [
  {
    name: "Multi-Tenant ERP — Wingital",
    date: "2026 — Present",
    Description: `A multi-tenant enterprise resource planning system serving multiple companies from one platform, with tenant isolation, role-based access, and bilingual Arabic/English (RTL) interfaces.`,
    Tools: "Next.js 16, NestJS 11, TypeScript, Prisma, PostgreSQL, Redis, Docker",
  },
  {
    name: "ROSETECH E-Commerce Platform",
    date: "2026 — Present",
    Description: `A full e-commerce platform for Wingital (Oman): product catalog, cart and checkout flows, and an admin side for managing the store, built as a React front end over an Express API.`,
    Tools: "React, Vite, Express 5, MongoDB, TypeScript",
  },
  {
    name: "Clothes Shop E-commerce Project",
    date: "june 2026",
    Description: `Developing a full-stack e-commerce application with a completed front-end and an in-progress back-end and Implemented product
browsing, cart system, and reusable UI components with a focus on performance and user experience.
`,
    Tools: "Vite.js, React.js, Mantine UI,Tailwind CSS, Axios, Chart.js",
  },
  {
    name: "School Mobile Application",
    date: "September 2024",
    Description: `Contributed to building a cross-platform mobile app for the school’s educational platform and assisted in API integration and feature
development for students and teachers.`,
    Tools: "React Native, Expo, TypeScript",
  },
  {
    name: "SustainGRC Intelligent Platform",
    date: "Jul 2024",
    Description: `SustainGRC Intelligent Platform, development across three key modules—ESG Compass Suite, LevelUp Zero Net, and GreenShield—focusing on ESG assessments, decarbonization, and financial services.`,
    Tools: "Vite.js, React.js, Mantine UI,Tailwind CSS, Axios, Chart.js",
  },
  {
    name: "Online-Doc-Web App",
    date: "Jan 2024",
    Description: `Online doctore appointment app like veseeta.com using react.js`,
    Tools: "React.js, Redux Toolkit, Axios, Bootstrap, Formik, Yup, JWT Decode, Moment.js, react-hot-toast, reacticons, react-router-dom.",
  },
  {
    name: "Online-Doc-Web App-Backend (Node.js)-Server",
    date: "Jan 2024",
    Description: `Online doctore appointment app like veseeta.com using react.js`,
    Tools: "Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, CORS, morgan, nodemailer.",
  },
  {
    name: "Showed-cart-item",
    date: "Jun 2024",
    Description: `Small Next.js app`,
    Tools: "Next JS, React JS, Bootstrap, Typescript, FontAwesome, Formik , Yup , React Hot Toast, Sass, Axios, react-dom.",
  },
  {
    name: "Blog Application",
    date: "May 2024",
    Description: `Next JS APP Blog Application is a full-stack web app built with Next JS, React It allows users to create, edit, delete, and view blog posts with a simple interface.`,
    Tools: "Next JS, React JS, Bootstrap, Typescript, FontAwesome, Formik , Yup , React Hot Toast, Sass, Axios, react-dom.",
  },
  {
    name: "Ecommerce Fresh-Cart_v2",
    date: "Oct 2023",
    Description: `Upadet Some UI and Add more feature for Fresh Cart project e-commerce app `,
    Tools: "React.js, Hooks, Function Components, Redux-toolkit , Route Academy APIs ,Bootstrap, Axios.",
  },
  {
    name: "Ecommerce Fresh-Cart_v1",
    date: "May 2023",
    Description: `The Fresh Cart project is an e-commerce app using React and with product browsing, filtering, and a shopping cart feature. It provides a responsive user experience for online shopping.`,
    Tools: "React.js, Hooks, Function Components, Redux-toolkit , Route Academy APIs ,Bootstrap, Axios.",
  },
  {
    name: "START FRAMEWORK",
    date: "Jan 2023",
    Description: `Start Project on React.js`,
    Tools: "React.js, Hooks, Function Components, Redux-toolkit , Route Academy APIs ,Bootstrap, Axios.",
  },
  {
    name: "Yafoz-Project",
    date: "May 2024",
    Description: `First Project At GameFireSA`,
    Tools: "HTMl,CSS,Sass,JaveScript",
  },
  {
    name: "Weather API",
    date: "Apr 2023",
    Description: `The Weather API project is a web application that provides real-time weather information using a third-party weather API. It features a simple, user-friendly interface for searching locations and displaying current weather conditions and forecasts.`,
    Tools: "HTMl,CSS,Sass,JaveScript",
  },
  {
    name: "MealsApp",
    date: "Mar 2023",
    Description: `The Meals App that allows users to browse and discover a variety of meal recipes. It features a user-friendly interface for searching and filtering recipes, along with detailed meal information.`,
    Tools: "HTMl,CSS,Sass,JaveScript",
  },
  {
    name: "DanielsProject",
    date: "Feb 2023",
    Description: `The Daniels Project is a portfolio website showcasing various web development projects and skills using modern technologies. It features a responsive design, interactive elements, and clear navigation to highlight work effectively.`,
    Tools: "HTMl,CSS,Sass,JaveScript",
  },

];
export default function Projects() {
  return (
    <div className="bg-gray-800 w-full p-2 sm:p-10 pb-20" id="Projects">
      <div className="container mx-auto px-3 md:px-10">
        <div className="flex justify-center">
          <h1 className="text-sky-400 font-bold text-3xl my-20">PROJECTS</h1>
        </div>
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {project.map((item, idx) => (
            <div className="bg-[#303741] h-70 p-10 shadow-sm shadow-sky-400 rounded-sm" key={idx}>
              <h1 className="text-sky-400 font-bold text-xl mb-3">
                {item.name}
              </h1>
              <span className="text-[#D9DCE3] font-thin text-sm">
                {item.date}
              </span>
              <h6 className="mt-10 text-sky-400">Description:</h6>
              <p className="text-[#D9DCE3] ">{item.Description}</p>
              <h6 className="mt-10 text-sky-400">Tools:</h6>
              <p className="text-[#D9DCE3]">{item.Tools}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
