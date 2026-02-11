import React from 'react'
import Spline from '@splinetool/react-spline'

const HeroSection = () => {
  return (
      <section className="relative flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 h-screen w-full bg-gradient-to-b from-violet-900 to-black overflow-hidden">

      {/* LEFT CONTENT */}
      <div className="flex flex-col items-start text-center md:text-left gap-6 max-w-xl z-10">
        
        <h1 className="text-4xl md:text-7xl font-bold text-white leading-tight">
          Hi, I’m{" "}
          <span className="block text-white">
            Vasanth.j
          </span>
        </h1>

        {/* Accent line */}
        <div className="w-20 h-1 bg-white/30 rounded-full" />

       <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
  A Full-Stack Developer crafting mobile apps with{" "}
  <span className="font-medium text-white">.NET MAUI</span> and building powerful
  web platforms using{" "}
  <span className="font-medium text-white">
    MongoDB, Express.js, React.js, and Node.js
  </span>{" "}
  (MERN stack).
</p>


        {/* CTA BUTTONS */}
        <div className="flex gap-4 pt-4">
          <button className="px-6 py-3 rounded-xl bg-white text-black font-medium hover:scale-105 transition">
            View Projects
          </button>
          <button className="px-6 py-3 rounded-xl border border-white/40 text-white hover:bg-white/10 transition">
            Contact Me
          </button>
        </div>
      </div>

      {/* RIGHT SPLINE */}
      <div className="w-full md:w-1/2 h-[300px] md:h-full flex items-center justify-center">
        <Spline scene="https://prod.spline.design/frT6qdTtSs3DQAdz/scene.splinecode" />
      </div>

    </section>
  )
}

export default HeroSection
