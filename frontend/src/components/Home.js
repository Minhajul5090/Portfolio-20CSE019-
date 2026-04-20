import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaPaperPlane } from 'react-icons/fa';
import { HiArrowDown } from 'react-icons/hi';

const Home = () => {
  const roles = ['CSE Student', 'Competitive Programmer', 'Full Stack Developer'];
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeEffect = () => {
      const current = roles[currentRole];
      
      if (!isDeleting && displayText.length < current.length) {
        setDisplayText(current.substring(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === current.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(current.substring(0, displayText.length - 1));
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(typeEffect, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayText, isDeleting, currentRole]);

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/resume/cv.pdf';
    link.download = 'Minhajul_Abedin_CV.pdf';
    link.click();
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-gray-50 dark:bg-gray-900">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-purple-100/30 to-gray-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent)]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
          >
            <span className="text-gray-900 dark:text-white">Hi, I'm </span>
            <span className="text-gradient">Minhajul Abedin</span>
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-8 min-h-[60px] md:min-h-[80px]"
          >
            <span className="text-gray-700 dark:text-gray-300">I'm a </span>
            <span className="text-purple-400 dark:text-purple-400">{displayText}</span>
            <span className="animate-pulse">|</span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-600 dark:text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto"
          >
            Passionate about building innovative solutions and solving complex problems
            through code. Always learning, always growing.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold text-white flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              <FaPaperPlane />
              Hire Me
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadCV}
              className="px-8 py-3 bg-gray-800 border-2 border-purple-500 rounded-lg font-semibold text-white flex items-center gap-2 hover:bg-gray-700 transition-all duration-300"
            >
              <FaDownload />
              Download CV
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, repeat: Infinity, repeatType: 'reverse', duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <HiArrowDown className="text-purple-400 text-4xl animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Home;

