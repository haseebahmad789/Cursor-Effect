import React, { useRef } from 'react'
import gsap from "gsap";
const App = () => {


  const cursorRef = useRef(null)
  const cursorTextRef = useRef(null)

  const mouseMove = (e) => {
    gsap.to(cursorRef.current,{
      x: e.clientX,
      y: e.clientY
    })
  }

  const mouseEnter = () => {
    gsap.to(cursorRef.current,{
      scale: 1,
      opacity: 1
    })
  }

  const mouseLeave = () => {
    gsap.to(cursorRef.current,{
      scale: 0,
      opacity: 0
    })
  }

  const MouseEnter = () => {
    gsap.to(cursorRef.current,{
      scale: 4,
      backgroundColor: "#ffffff8a",
      
    })
    gsap.to(cursorTextRef.current,{
      opacity: 1,
      scale: 1
    })
  }

  const MouseLeave = () => {
    gsap.to(cursorRef.current,{
      scale: 1,
    })

    gsap.to(cursorTextRef.current,{
      opacity: 0,
      scale: 0
    })
  }

  return (
    <div onMouseMove={mouseMove} onMouseEnter={mouseEnter} onMouseLeave={mouseLeave} className='w-full h-screen bg-[#0f0f0f] text-[#F1F1F1]'>
      <div ref={cursorRef} className="cursor fixed top-0 left-0 z-[999] w-[.7vw] h-[.7vw] bg-white rounded-full flex items-center justify-center pointer-events-none">
        <span ref={cursorTextRef} className='text-[#0f0f0f] text-[5px] opacity-0' >View</span>
      </div>

      <div className="main w-full h-screen flex items-center justify-center">
        <div className="image w-[60vw] h-[60vh] relative">
          <div onMouseEnter={MouseEnter} onMouseLeave={MouseLeave} className="overlay w-full h-full absolute z-[10] bg-transparent cursor-pointer"></div>
          <img className='w-full h-full object-cover' src="https://plus.unsplash.com/premium_photo-1748012830674-b91b04bf3d81?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Image" />
        </div>
      </div>
    </div>
  )
}

export default App