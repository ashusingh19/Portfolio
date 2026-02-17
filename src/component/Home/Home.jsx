import React from 'react'
import man from "../../assets/man.png"
import "./Home.css"
import {Typewriter} from "react-simple-typewriter"
const Home = () => {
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
      <button>HIRE ME</button>
      </div>
      </div> 
      <div className="righthome">
        <img src={man}/>
      </div>
    </div>
  )
}

export default Home
