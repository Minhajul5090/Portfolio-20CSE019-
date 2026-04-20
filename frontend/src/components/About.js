import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="py-20 bg-gray-800/50" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          <span className="text-gradient">About Me</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-12"
        ></motion.div>

        {/* Photo and Bio Side by Side */}
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl blur-2xl opacity-50"
              ></motion.div>
              <div className="relative bg-gray-800 rounded-2xl p-8 shadow-2xl">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="w-full max-w-xs mx-auto relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  {imageError ? (
                    <div className="relative w-full aspect-square bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-6xl font-bold text-white border-4 border-purple-500/50 shadow-2xl">
                      MA
                    </div>
                  ) : (
                    <motion.img
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      src="/Images/Minhajul.jpg"
                      alt="Minhajul Abedin"
                      className="relative w-full aspect-square object-cover rounded-full border-4 border-purple-500/50 shadow-2xl"
                      onError={() => setImageError(true)}
                      whileHover={{ scale: 1.05 }}
                    />
                  )}
                </motion.div>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="relative bg-gray-800 rounded-2xl p-8 shadow-2xl">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-gray-300 text-lg leading-relaxed"
                >
                  I'm Minhajul Abedin, a passionate Computer Science and Engineering student 
                  with a strong interest in competitive programming and full-stack development. 
                  I love solving complex problems and building innovative solutions that make 
                  a difference. My journey in programming started with competitive programming, 
                  which taught me the importance of efficient algorithms and clean code.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-gray-300 text-lg leading-relaxed mt-4"
                >
                  Currently, I'm focused on expanding my skills in web development, working 
                  with modern technologies like React, Node.js, and Django. I'm always eager 
                  to learn new technologies and take on challenging projects.
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
