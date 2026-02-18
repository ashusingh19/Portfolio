import React from 'react'
import './Home.css'
import man from '../../assets/man.png'
import { Typewriter } from 'react-simple-typewriter'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
function Home() {
  useGSAP(()=>{
   let tl1=gsap.timeline();
      tl1.from('.line1',{
        y:80,
        duration:1,
        opacity:0,
      })
      tl1.from('.line2',{
         y:80,
        duration:1,
        opacity:0,
      })
      tl1.from('.line3',{
         y:80,
        duration:1,
        opacity:0,
      })
      gsap.from('.righthome img',{
         x:200,
        duration:1,
        opacity:0,
      })
    })
  return (
    <div id='home'>
     <div className="lefthome">
      <div className='homedetails'>
        <div className="line1">I'M</div>
        <div className="line2">ASHUTOSH SINGH</div>
        <div className="line3">
          <Typewriter
          words ={["Aspiring Full Stack Developer", "Building Web & Mobile Application","Strong in DSA(C++)"]}
          loop
          cursor
          cursorStyle="_"
          typeSpeed={100}
          delaySpeed={50}
          />
        </div>
      {/* <button>HIRE ME</button> */}
      </div>
      </div> 
      <div className="righthome">
        <img src={man}/>
      </div>
    </div>
  )
}

export default Home
