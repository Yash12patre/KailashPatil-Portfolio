import React from 'react'
import { FaLinkedin } from 'react-icons/fa'
import { FaSquareXTwitter } from 'react-icons/fa6'
import { FaGithub } from 'react-icons/fa'
import { FaInstagram } from 'react-icons/fa'
import { FaFilePdf } from "react-icons/fa";
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='mb-20 grid grid-cols-3 items-center py-6 px-10'>
        <div className='flex flex-shrink-0 cursor-pointer items-center'>
               <h2 className='text-3xl '>KP</h2>
        </div>
        <div className='text-center flex-col'>
           <a href="mailto:kailash.patil428@gmail.com" className='block text-sm md:text-base text-gray-300'> kailash.patil428@gmail.com</a>
           <a href="tel:+918892186384" className='block text-sm md:text-base text-gray-300'> +91 88921 86384</a>
        </div>
        <div className='flex justify-end items-center gap-4 text-2xl'>
           <a href="https://www.linkedin.com/in/kailash-patil-2480b7158/" target="_blank" rel="noopener noreferrer">
             <FaLinkedin className='cursor-pointer'/>
           </a>
           <a   href='https://drive.google.com/file/d/1bi7G1OrRGtwgXL-RCBJ_SUsL5l9Mc5ic/view'  target="_blank" rel="noopener noreferrer">
             <FaFilePdf className='cursor-pointer' />
           </a>
        </div>
    </div>
  )
}

export default Navbar