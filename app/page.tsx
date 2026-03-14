"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {

  const [open, setOpen] = useState(false);

  return (

    <div className="min-h-screen">

      {/* OPEN BOX */}

      {!open && (
        <div className="flex items-center justify-center min-h-screen">

          <motion.div
            onClick={() => setOpen(true)}
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: [0, -20, 0] }}  // floating effect
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="border-2 border-white px-14 py-6 text-2xl cursor-pointer rounded-3xl bg-gray-800 text-white shadow-lg"
          >
            OPEN
          </motion.div>

        </div>
      )}
      {/* NAVBAR */}

      <div className="w-full border-b mb-10 bg-gradient-to-r from-purple-500 to-blue-500 text-white">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

          <h1 className="font-bold text-xl">
            Chhavi Sisodia
          </h1>

          <div className="space-x-6">

            <a href="#about">About</a>

            <a href="#projects">Projects</a>

            <a href="#skills">Skills</a>

            <a href="#education">Education</a>

            <a href="#certifications">Certifications</a>

          </div>

        </div>

      </div>

      {/* WEBSITE CONTENT */}

      {open && (

        <motion.div
          initial={{ y: 400, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 2 }}
          className="p-10 max-w-4xl mx-auto w-full"
        >

          {/* HERO */}

          {/* HERO SECTION */}

          <section className="mb-20">

            <h1 className="text-6xl font-bold text-purple-600">
              Chhavi Sisodia
            </h1>

            <p className="text-xl mt-4">
              Software Engineering Intern | Full Stack Developer
            </p>

            <p className="mt-4 text-gray-600">
              B.Tech Computer Science student passionate about
              building modern web applications and solving real-world problems.
            </p>

            <div className="mt-6 flex gap-4">

              <a
                href="https://github.com/chhavisisoida13-dev"
                className="border px-6 py-3 rounded-lg"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/chhavi-sisodia"
                className="border px-6 py-3 rounded-lg"
              >
                LinkedIn
              </a>

            </div>

          </section>

          <p className="mt-4">
            chhavisisoida13@gmail.com
          </p>

          <p>
            LinkedIn: linkedin.com/in/chhavi-sisodia
          </p>

          <p>
            GitHub: github.com/chhavisisoida13-dev
          </p>


          {/* ABOUT */}

          <motion.section
            id="about"
            className="mt-20"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >


            <h2 className="text-3xl font-bold mb-4">
              About
            </h2>

            <p>
              B.Tech Computer Science student with an interest in full-stack
              and software development. Hands-on experience with MERN stack
              and React.js, along with building real-world projects to strengthen
              coding and problem-solving skills. Projects and code are actively
              maintained on GitHub. Currently seeking internship opportunities.
            </p>

          </motion.section>


          {/* PROJECTS */}

          <motion.section
            id="projects"
            className="mt-20"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h2 className="text-3xl font-bold mb-6">
              Projects
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 text-white hover:shadow-[0_0_25px_#7c3aed] hover:-translate-y-3 transition duration-500">                <h3 className="text-xl font-bold mb-2">
                Overlay AI Desktop Application
              </h3>

                <p className="text-sm mb-3">
                  Electron.js • React.js • JavaScript • REST APIs
                </p>

                <p className="text-gray-100">
                  AI-powered desktop overlay application for real-time
                  user interaction and assistance using Electron and React.
                </p>

              </div>


              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 text-white hover:shadow-[0_0_25px_#7c3aed] hover:-translate-y-3 transition duration-500">                <h3 className="text-xl font-bold mb-2">
                Agentic Scam Honeypot System
              </h3>

                <p className="text-sm mb-3">
                  Node.js • Express.js • JavaScript • REST APIs
                </p>

                <p className="text-gray-100">
                  Agent-based scam honeypot system that simulates
                  conversations and analyzes fraudulent behaviour.
                </p>

              </div>

            </div>




          </motion.section>


          {/* SKILLS */}

          <motion.section
            id="skills"
            className="mt-20"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >


            <h2 className="text-3xl font-bold mb-6">
              Skills
            </h2>
            <motion.section id="skills" className="mt-20">



              <div className="flex flex-wrap gap-3">

                <span className="bg-purple-500 text-white px-4 py-2 rounded-lg">C</span>
                <span className="bg-yellow-500 text-white px-4 py-2 rounded-lg">C++</span>
                <span className="bg-blue-500 text-white px-4 py-2 rounded-lg">Java</span>
                <span className="bg-green-500 text-white px-4 py-2 rounded-lg">Python</span>
                <span className="bg-pink-500 text-white px-4 py-2 rounded-lg">JavaScript</span>
                <span className="bg-indigo-500 text-white px-4 py-2 rounded-lg">MongoDB</span>
                <span className="bg-red-500 text-white px-4 py-2 rounded-lg">Express.js</span>
                <span className="bg-teal-500 text-white px-4 py-2 rounded-lg">React.js</span>
                <span className="bg-orange-500 text-white px-4 py-2 rounded-lg">Node.js</span>
                <span className="bg-gray-700 text-white px-4 py-2 rounded-lg">Git</span>
                <span className="bg-purple-700 text-white px-4 py-2 rounded-lg">MERN Stack</span>

              </div>

            </motion.section>
          </motion.section>




          {/* EDUCATION */}

          <motion.section
            id="education"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-20"
          >

            <h2 className="text-3xl font-bold mb-6">
              Education
            </h2>

            <ul className="space-y-3">

              <li>
                Meerut Institute of Engineering and Technology
                Computer Science and Information Technology (2023-2027)
              </li>

              <li>
                D.D.P.S – Intermediate (2021-22)
              </li>

              <li>
                M.G. Public School – High School (2019-20)
              </li>

            </ul>

          </motion.section>


          {/* CERTIFICATIONS */}

          <motion.section
            id="certifications"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.7 }}
            className="mt-20 mb-20"
          >

            <h2 className="text-3xl font-bold mb-6">
              Certifications
            </h2>

            <p>
              IHUB DivyaSampark – Fundamentals of Python for Machine Learning,
              Data Science and Web Development
            </p>

          </motion.section>

        </motion.div>

      )
      }

    </div >

  );
}