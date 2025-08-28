import React from 'react'
import Card from '../Card/Card'
import './Projects.css'
import digitel from '../../assets/digitel.png'
import amdc from '../../assets/amdc.png'
import roo from '../../assets/roo.png'
import shopfinity from '../../assets/shopfinity.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)


const Projects = () => {
  useGSAP(() => {
    gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 20%",

      }
    })

     gsap.from(".slider",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 20%",

      }
    })
  })
  return (
    <div id='projects'>
      <h1 id='para'>1+ YEAR EXPERIENCE IN PROJECTS</h1>
      <div className="slider">
        <Card title="DIGITEL INTEGRATED SOLUTIONS" image={digitel}/>
        <Card title="AMDC" image={amdc}/>
        <Card title="Raina Organic Oils" image={roo}/>
        <Card title="Shopfinity" image={shopfinity}/>
      </div>
    </div>
  )
}

export default Projects