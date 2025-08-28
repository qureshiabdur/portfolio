import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import react from '../../assets/react.png'
import javascript from '../../assets/javascript.png'
import tailwind from '../../assets/tailwind.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  useGSAP(() => {
    gsap.from(".circle", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scrub: 2,
        start: "top 60%",
        end: "top 20%",
      },
    });

    gsap.from(".line", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });

    gsap.from(".aboutdetails h1", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails h1",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });

    gsap.from(".aboutdetails ul", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails ul",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });

    gsap.from(".rightabout", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightabout",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });
  });

  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>NAME</span> : ABDUR REHMAN QURESHI
              </li>
              <li>
                <span>AGE</span> : 21 YEARS
              </li>
              <li>
                <span>GENDER</span> : MALE
              </li>
              <li>
                <span>LANGUAGE KNOWN</span> : URDU, ENGLISH
              </li>
            </ul>
          </div>
          <div className="education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>DEGREE</span> : BS
              </li>
              <li>
                <span>BRANCH</span> : SOFTWARE ENGINEERING
              </li>
              <li>
                <span>UNIVERSITY</span> : VIRTUAL UNIVERSITY (VU)
              </li>
            </ul>
          </div>
          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>REACT</li>
              <li>MATERIAL UI</li>
              <li>JAVASCRIPT</li>
              <li>TAILWIND</li>
              <li>NODE JS</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="REACT" image={react} />
        <Card title="JAVASCRIPT" image={javascript} />
        <Card title="Tailwind CSS" image={tailwind} />
      </div>
    </div>
  )
}

export default About
