import React from 'react'
import { CONTACT } from '../constants'
import { Link } from 'react-router-dom'
import {motion} from "framer-motion"

function Contact() {
  return (
    <div className='border-b border-neutral-800 pb-24'>
      <motion.h2 
      whileInView={{opacity:1, y:0 }}
      initial={{opacity:0,y:-100}}
      transition={{duration:0.5}}
      className='my-10 text-center text-4xl'>Get in Touch</motion.h2>
      <div className='text-center tracking-tighter '>
        {/* <motion.p 
        whileInView={{opacity:1, x:0 }}
        initial={{opacity:0,x:-100}}
        transition={{duration:1}}
        className='my-4'>{CONTACT.address}</motion.p> */}
        <motion.p 
         whileInView={{opacity:1, x:0 }}
         initial={{opacity:0,x:100}}
         transition={{duration:1}}
        className='my-4'>{CONTACT.phoneNo}</motion.p>
        <a
          href={`mailto:kailash.patil428@gmail.com`}
          className='border-b'
        >
          kailash.patil428@gmail.com
        </a>
      </div>
    </div>
  )
}

export default Contact