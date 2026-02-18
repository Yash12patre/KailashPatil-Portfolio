import React from 'react';
import { EXPERIENCES } from '../constants'; // Adjust the path as needed
import { motion } from 'framer-motion';

function Experience() {
    return (
        <div className="border-b border-neutral-800 pb-24">
            <motion.h2
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                transition={{ duration: 0.5 }}
                className="my-20 text-center text-4xl">
                Experience
            </motion.h2>
            <div>
                {EXPERIENCES.map((experience, index) => (
                    <div
                        key={index}
                        className="mb-12 flex flex-wrap lg:justify-center"
                        role="region"
                        aria-labelledby={`experience-${index}`}>
                        
                        {/* Right Section */}
                        <motion.div
                            whileInView={{ opacity: 1, x: 0 }}
                            initial={{ opacity: 0, x: 100 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="w-full lg:w-3/4">
                            <h3
                                id={`experience-${index}`}
                                className="mb-2 font-semibold text-blue-600 text-lg">
                                {experience.role} at {experience.company}
                            </h3>
                            <p className="mb-4 text-neutral-400 whitespace-pre-wrap">
                                {experience.description}
                            </p>
                            <span className="block mb-2 text-sm text-neutral-500">
                                {experience.year}
                            </span>
                            
                        </motion.div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Experience;