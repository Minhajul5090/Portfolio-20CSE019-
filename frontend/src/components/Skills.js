import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = {
    frontend: [
      {
        name: "React",
        level: 80,
        color: "from-blue-400 to-cyan-400",
        icon: "⚛️",
      },
      {
        name: "JavaScript",
        level: 85,
        color: "from-yellow-400 to-yellow-500",
        icon: "📜",
      },
      {
        name: "HTML",
        level: 90,
        color: "from-orange-500 to-red-500",
        icon: "🌐",
      },
      {
        name: "CSS",
        level: 85,
        color: "from-blue-500 to-indigo-500",
        icon: "🎨",
      },
      {
        name: "Tailwind CSS",
        level: 80,
        color: "from-cyan-400 to-blue-500",
        icon: "💨",
      },
    ],
    backend: [
      {
        name: "Node.js",
        level: 75,
        color: "from-green-400 to-green-500",
        icon: "🟢",
      },
      {
        name: "Express.js",
        level: 75,
        color: "from-gray-400 to-gray-600",
        icon: "🚂",
      },
      {
        name: "Django",
        level: 80,
        color: "from-green-500 to-green-600",
        icon: "🦄",
      },
      {
        name: "Python",
        level: 85,
        color: "from-yellow-500 to-yellow-600",
        icon: "🐍",
      },
      {
        name: "REST API",
        level: 75,
        color: "from-purple-500 to-pink-500",
        icon: "🔌",
      },
    ],
    database: [
      {
        name: "MongoDB",
        level: 75,
        color: "from-green-500 to-emerald-500",
        icon: "🍃",
      },
      {
        name: "PostgreSQL",
        level: 70,
        color: "from-blue-600 to-blue-700",
        icon: "🐘",
      },
      {
        name: "MySQL",
        level: 70,
        color: "from-orange-600 to-orange-700",
        icon: "🗄️",
      },
    ],
    tools: [
      {
        name: "Git/GitHub",
        level: 85,
        color: "from-gray-500 to-gray-600",
        icon: "🔧",
      },
      {
        name: "VS Code",
        level: 90,
        color: "from-blue-500 to-blue-600",
        icon: "💻",
      },
      {
        name: "Postman",
        level: 80,
        color: "from-orange-500 to-orange-600",
        icon: "📮",
      },
      {
        name: "Linux",
        level: 75,
        color: "from-yellow-600 to-orange-600",
        icon: "🐧",
      },
    ],
    programming: [
      {
        name: "C++",
        level: 90,
        color: "from-blue-500 to-blue-600",
        icon: "⚡",
      },
      {
        name: "Python",
        level: 85,
        color: "from-yellow-500 to-yellow-600",
        icon: "🐍",
      },
    ],
  };

  const allSkills = [
    ...skillCategories.frontend,
    ...skillCategories.backend,
    ...skillCategories.database,
    ...skillCategories.tools,
    ...skillCategories.programming,
  ];

  // Remove duplicates (Python appears in both backend and programming)
  const uniqueSkills = Array.from(
    new Map(allSkills.map((skill) => [skill.name, skill])).values()
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section id="skills" className="py-20 bg-gray-900" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          <span className="text-gradient">Skills</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-12"
        ></motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {uniqueSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                y: -10,
                rotateY: 5,
              }}
              className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 shadow-lg group relative overflow-hidden"
            >
              {/* Animated background */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></motion.div>

              <div className="relative z-10">
                <div className="text-center mb-4">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: 0.2 + index * 0.1,
                      type: "spring",
                    }}
                    className="text-4xl mb-3"
                  >
                    {skill.icon}
                  </motion.div>
                  <motion.h3
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-xl font-semibold text-white mb-3"
                  >
                    {skill.name}
                  </motion.h3>

                  <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{
                        duration: 1.5,
                        delay: 0.5 + index * 0.1,
                        ease: [0.6, -0.05, 0.01, 0.99],
                      }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full shadow-lg relative`}
                    >
                      {/* Shimmer effect */}
                      <motion.div
                        animate={{
                          x: ["-100%", "100%"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 1,
                          ease: "easeInOut",
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                      ></motion.div>
                    </motion.div>
                  </div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                    className="text-gray-400 text-sm mt-2 font-semibold"
                  >
                    {skill.level}%
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
