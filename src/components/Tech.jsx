import React from 'react'
import { RiReactjsLine } from 'react-icons/ri'
import { TbBrandNextjs } from 'react-icons/tb'
import { IoLogoJavascript } from "react-icons/io";
import { animate, motion } from "framer-motion"
import { SiMongodb } from 'react-icons/si'
import { DiRedis } from 'react-icons/di'
import { FaNodeJs } from 'react-icons/fa'
import { SiExpress } from "react-icons/si";
import { SiReactrouter } from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";
import { SiTypescript } from "react-icons/si";
import { LiaSalesforce } from "react-icons/lia";
import { FaIntercom } from "react-icons/fa";
import { FaSlack } from "react-icons/fa";
import { FaJira } from "react-icons/fa";
import { SiAdp } from "react-icons/si";
import { SiZendesk } from "react-icons/si";
import { SiGooglesheets } from "react-icons/si";


const iconVarients=(duration)=>({
    initial:{y:-10},
    animate:{
        y:[10,-10],
        transition:{
            duration:duration,
            ease:"linear",
            repeat:Infinity,
            repeatTime:"reverse",
        },
    },
});

function Tech() {
  return (
    <div className='border-b border-neutral-800 pb-24'>
        <motion.h1 
        whileInView={{opacity:1, y:0}}
        initial={{opacity:0 ,y:-100}}
        transition={{duration:1.5}}
        className='my-20 text-center text-4xl'>Technologies</motion.h1>
        <motion.div
        whileInView={{opacity:1,x:0}}
        initial={{opacity:0,x:-100}}
        transition={{duration:1.5}}
        className='flex flex-wrap items-center justify-center gap-4'>
            <motion.div 
                variants={iconVarients(2.5)}
                initial="initial"
                animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <LiaSalesforce className='text-7xl text-cyan-700'></LiaSalesforce>
            </motion.div>
            <motion.div 
            variants={iconVarients(5)}
            initial="initial"
            animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <FaIntercom className='text-7xl text-neutral-400'></FaIntercom>
            </motion.div>
            <motion.div 
            variants={iconVarients(7.5)}
            initial="initial"
            animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <FaSlack className='text-7xl text-green-500'></FaSlack>
            </motion.div>
            <motion.div 
            variants={iconVarients(5)}
            initial="initial"
            animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <FaJira className='text-7xl text-red-700'></FaJira>
            </motion.div>
            <motion.div 
            variants={iconVarients(2.5)}
            initial="initial"
            animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <SiAdp className='text-7xl text-yellow-600'></SiAdp>
            </motion.div>
            <motion.div 
            variants={iconVarients(5)}
            initial="initial"
            animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <SiExpress className='text-7xl text-yellow-700'></SiExpress>
            </motion.div>
            <motion.div 
            variants={iconVarients(7.5)}
            initial="initial"
            animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <SiZendesk  className='text-7xl text-red-700'></SiZendesk>
            </motion.div>
            <motion.div 
            variants={iconVarients(5)}
            initial="initial"
            animate="animate"
            className='rounded-2xl border-4 border-neutral-800 p-4 '>
                <SiGooglesheets   className='text-7xl text-neutral-400'></SiGooglesheets>
            </motion.div>
            
            
        </motion.div>

    </div>
  )
}

export default Tech