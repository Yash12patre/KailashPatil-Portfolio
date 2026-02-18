import React from 'react'
import second from "../assets/second.png"
import { ABOUT_TEXT } from '../constants'
import { motion } from "framer-motion"

function About() {
    return (
        <div className='border-b border-neutral-900 pb-4'>
            <h2 className='my-20 text-center text-4xl'>About
                <span className='text-neutral-500'>Me</span>
            </h2>
            <div className='flex flex-wrap justify-center lg:justify-between'>
                <motion.div 
                whileInView={{opacity:1, x:0}}
                initial={{opacity:0, x:-100}}
                transition={{duration:0.5}}
                className='w-full lg:w-1/2 lg:p-8'>
                    <div className='flex items-center justify-center'>
                    <img src={second} class="md:w-48 lg:w-64 xl:w-80 h-auto rounded-md object-cover 
         md:mx-4 lg:mx-6 xl:mx-8 
         sm:w-32 xs:w-24" alt="Responsive Image"/>
                    </div>
                </motion.div>
                <motion.div 
                whileInView={{opacity:1, x:0}}
                initial={{opacity:0 , x:100}}
                transition={{duration:0.5}} 
                className='flex-1 lg:flex-1/2'>
                    <p className='my-2 max-w-xl py-6 whitespace-pre-line'>{ABOUT_TEXT}</p>
                </motion.div>
            </div>
        </div>
    )
}

export default About