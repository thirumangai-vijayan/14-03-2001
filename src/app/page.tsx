"use client";
import { Button } from "@/components/ui/button";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Timeline } from "@/components/ui/timeline";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { FlipWords } from "@/components/ui/flip-words";
import { GoArrowUpRight } from "react-icons/go";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { FaAws } from "react-icons/fa";
import { FaLaravel } from "react-icons/fa";
import { BiLogoMongodb } from "react-icons/bi";
import { FaGithub } from "react-icons/fa";
import { SiMysql } from "react-icons/si";
import { DiJqueryLogo } from "react-icons/di";
import Projects from "./(Components)/Projects";
import Link from "next/link";
import Contact from "./(Components)/Contact";

export default function Home() {
  const data = [
    {
      title: "July-2025 to present",
      companyName:"K.S.R College of Arts and Science, Thiruchengode",
      position:"Assistant Professor",
      content: (
        <div>
          <p className="mb-8 text-md font-normal text-neutral-800 md:text-sm dark:text-neutral-200 mt-4">
            Teaching Data Science, Machine Learning, and Computer Science subjects, Designing curriculum and preparing academic materials and Mentoring students in academic and project development
          </p>
        </div>
      ),
    },
    {
      title: "April-2023 to June-2025",
      companyName:"Vivekanandha College of Arts and Science, Namakkal",
      position:"Software Associate",
      content: (
        <div>
          <p className="mb-8 text-md font-normal text-neutral-800 md:text-sm dark:text-neutral-200 mt-4">
            Assisted in implementing data-driven features and analytics solutions
            Supported institutional software systems and technical initiatives
          </p>
        </div>
      ),
    },
  ];

  const testimonials = [
  {
    id:1,
    quote:FaHtml5,
  },
  {
    id:2,
    quote:FaCss3,
  },
  {
    id:3,
    quote:FaReact,
  },
  {
    id:4,
    quote:FaNodeJs,
  },
  {
    id:5,
    quote:FaAws,
  }, 
  {
    id:6,
    quote:FaLaravel,
  },
  {
    id:7,
    quote:BiLogoMongodb,
  },
  {
    id:8,
    quote:FaGithub,
  },
  {
    id:9,
    quote:SiMysql,
  },
  {
    id:10,
    quote:DiJqueryLogo,
  },
  ];

  return (
    <>
      <section className="flex flex-col justify-center items-center gap-4 max-h-[100vh]">
        <span className="text-3xl text-left font-semibold">Hi, I'm</span>
        <h1 className="font-[1000] text-center md:text-6xl text-3xl dark:dark_mode py-2">
          Thirumangai Vijayan
        </h1>
        <div className="flex flex-row items-center">
            <span className="text-2xl font-normal text-neutral-600 dark:text-neutral-400">
                <span className="">Proficient in{" "}</span>
              <FlipWords words={["Python","Data Structures & Algorithms","Computer Science Fundamentals","Data science", "Data analytics"]} />
            </span>
        </div>
        {/* <div className="flex gap-4 items-center">
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            className="dark:bg-transparent bg-white text-black dark:text-white flex items-center space-x-2"
          >
            <Link href="#project">Projects</Link>
          </HoverBorderGradient>
          <Link href={'/resume/resume.pdf'} target="_blank"><Button className="w-45 h-10 rounded-xl text-black bg-transparent border dark:border-white dark:border-neutral-400 dark:text-white text-sm hover:bg-transparent">Download Resume <GoArrowUpRight /></Button></Link>
        </div> */}
      </section>
      <section className="flex flex-col mt-[80px]" id="about">
        <h2 className="text-3xl md:text-4xl text-black dark:text-white max-w-4xl">
          <TextGenerateEffect words="A little bit About Me" />  
        </h2>
        <div className="w-full h-px dark:bg-zinc-800 bg-neutral-300 mt-4"></div>
        <div className="grid grid-flow-col grid-rows-3 gap-4 pt-10">
        <div className="row-start-1 row-end-4 mb-4">
          <div className="dark:text-neutral-300 text-justify md:max-w-5xl space-y-1">
            
            <div className="text-xl font-semibold">Experienced Assistant Professor 🌟</div><br/>

            <div>
              I am an Assistant Professor of Data Science at K.S.R College of Arts and Science, 
              with a strong academic foundation in Computer Science and a deep passion for 
              teaching, research, and technological innovation.
              With a Master’s degree in Computer Science and professional experience in both 
              academia and industry, I bridge theoretical knowledge with practical applications 
              to prepare students for real-world challenges.
            </div><br/>
            <div>
              My areas of expertise include Data Science, Machine Learning, Artificial Intelligence, 
              Python Programming, Full Stack Development, and Academic Research Mentorship.
            </div><br/>

            <div>
              I am committed to fostering analytical thinking, hands-on learning, and innovation 
              in the classroom while continuously advancing my knowledge in emerging 
              data-driven technologies.
              My mission is to empower students with the technical skills, confidence, and 
              problem-solving mindset required to excel in the rapidly evolving field of 
              Data Science and Artificial Intelligence.
            </div><br/>
          </div>
        </div> 
      </div>
      </section>
      <section id="experience">
        <Timeline data={data} />
      </section>
      <section className="flex flex-col mt-[20px] md:w-5xl" id="skill">
        <h2 className="text-3xl md:text-4xl text-black dark:text-white md:max-w-4xl">
          <TextGenerateEffect words="Tools of My Trade" />  
        </h2>
        <div className="w-full h-px dark:bg-zinc-800 bg-neutral-300 mt-4"></div>
        <div className="grid grid-flow-col grid-rows-3 gap-4 pt-10">
            <div className="row-start-1 row-end-4 mb-4">
                <InfiniteMovingCards
                  items={testimonials}
                  direction="left"
                  speed="slow"
                />
            </div>
        </div>
      </section> 
      {/* <section className="flex flex-col md:w-5xl" id="project">
        <Projects/> 
      </section> */}
      <section className="flex flex-col mt-[20px] md:w-5xl" id="skill">
        <h2 className="text-3xl md:text-4xl text-black dark:text-white md:max-w-4xl">
          <TextGenerateEffect words="Contact Me" /> 
          <p className="text-sm mt-3">If you have any inquiries or feedback, please don't hesitate to get in touch with us.</p> 
        </h2>
        <div className="w-full h-px dark:bg-zinc-800 bg-neutral-300 mt-4"></div>
        <div className="grid grid-flow-col grid-rows-3 gap-4 pt-10 justify-center items-center" id="contact_us">
            <div className="row-start-1 row-end-4 mb-4">
              <Contact/>
            </div>
        </div>
      </section> 
    </>
  );
}
