import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      id: 1,
      degree: "Master of Science in Computer Science and Engineering",
      institution: "Gopalganj Science and Technology University",
      location: "Gopalganj, Bangladesh",
      period: "2020 - 2022",
      description:
        "Pursuing MSc in CSE with focus on advanced algorithms, machine learning, web development, and software engineering.",
      courses: [
        "Advanced Data Structures",
        "Machine Learning",
        "Database Systems",
        "Software Engineering",
        "Web Development",
      ],
      gpa: "CGPA: 3.23",
    },
    {
      id: 2,
      degree: "Bachelor of Science in Computer Science and Engineering",
      institution: "Gopalganj Science and Technology University",
      location: "Gopalganj, Bangladesh",
      period: "2018 - 2022",
      description:
        "Completed BSc in CSE with focus on algorithms, data structures, web development, and software engineering.",
      courses: [
        "Data Structures",
        "Algorithms",
        "Database Systems",
        "Software Engineering",
        "Web Development",
      ],
      gpa: "CGPA: 3.30",
    },
  ];

  return (
    <section id="education" className="py-20 bg-gray-900" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          <span className="text-gradient">Education</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-12"
        ></motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 shadow-lg"
            >
              {/* Timeline Line */}
              {index < education.length - 1 && (
                <div className="absolute left-8 top-24 w-0.5 h-full bg-gradient-to-b from-purple-500 to-blue-500 opacity-30"></div>
              )}

              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
                  className="flex-shrink-0"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                    <FaGraduationCap />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                    className="text-2xl font-bold text-white mb-2"
                  >
                    {edu.degree}
                  </motion.h3>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.2 }}
                    className="flex flex-wrap items-center gap-4 mb-3 text-gray-400"
                  >
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-purple-400" />
                      <span>{edu.institution}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-blue-400" />
                      <span>{edu.period}</span>
                    </div>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                    className="text-gray-300 mb-4 leading-relaxed"
                  >
                    {edu.description}
                  </motion.p>

                  {edu.courses && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                      className="mb-4"
                    >
                      <h4 className="text-purple-400 font-semibold mb-2">
                        Key Courses:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.courses.map((course, courseIndex) => (
                          <motion.span
                            key={courseIndex}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{
                              duration: 0.3,
                              delay: 0.8 + index * 0.2 + courseIndex * 0.1,
                            }}
                            whileHover={{ scale: 1.1 }}
                            className="px-3 py-1 bg-gray-700/50 rounded-lg text-gray-300 text-sm hover:bg-purple-500/20 hover:text-purple-300 transition-all duration-300"
                          >
                            {course}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {edu.gpa && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                      className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/50 rounded-lg"
                    >
                      <span className="text-purple-300 font-semibold">
                        {edu.gpa}
                      </span>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
