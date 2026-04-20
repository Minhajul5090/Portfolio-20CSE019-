import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaTrophy, FaCode, FaChartLine, FaExternalLinkAlt, FaAward, FaUser } from 'react-icons/fa';
import { SiCodeforces, SiLeetcode, SiCodechef } from 'react-icons/si';

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [codeforcesData, setCodeforcesData] = useState(null);
  const [loading, setLoading] = useState(false);

  const stats = [
    { label: 'Projects Completed', value: '20+', icon: FaCode },
    { label: 'Problems Solved', value: '1200+', icon: FaAward },
    { label: 'Contests Participated', value: '200+', icon: FaUser },
  ];

  const codeforcesUsername = 'minhajul5090';
  const leetcodeUsername = 'minhajul5090';
  const codechefUsername = 'minhajul5090';

  const achievements = [
    {
      id: 1,
      platform: 'Codeforces',
      username: codeforcesUsername,
      icon: SiCodeforces,
      color: 'from-red-500 to-orange-500',
      stats: {
        maxRating: 1204,
        problemsSolved: 700,
        rank: 'Pupil',
      },
      profileUrl: 'https://codeforces.com/profile/minhajul5090',
      achievements: [
        'Max Rating: 1204 (Pupil)',
        'Solved 700+ problems',
        'Active competitive programmer',
      ],
    },
    {
      id: 2,
      platform: 'CodeChef',
      username: codechefUsername,
      icon: SiCodechef,
      color: 'from-orange-500 to-yellow-500',
      stats: {
        maxRating: 1533,
        problemsSolved: 150,
        rank: '2 Star',
      },
      profileUrl: 'https://www.codechef.com/users/minhajul5090',
      achievements: [
        'Max Rating: 1533 (2 Star)',
        'Solved 150+ problems',
        'Participated in 40+ contests',
      ],
    },
    {
      id: 3,
      platform: 'LeetCode',
      username: leetcodeUsername,
      icon: SiLeetcode,
      color: 'from-yellow-500 to-orange-500',
      stats: {
        problemsSolved: 0, // Will be updated dynamically if available
      },
      profileUrl: 'https://leetcode.com/u/minhajul5090/',
      achievements: [
        'Solved numerous algorithmic problems',
        'Active problem solver',
        'Strong foundation in DSA',
      ],
    },
  ];

  const otherAchievements = [
    {
      title: 'Competitive Programming Excellence',
      description: 'Solved 1200+ problems and participated in 200+ contests across multiple platforms',
      icon: FaTrophy,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'CSES Problem Set',
      description: 'Solved 60+ problems focused on Data Structures & Algorithms',
      icon: FaCode,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Multi-Platform Achiever',
      description: 'Active on Codeforces, CodeChef, LeetCode, GeeksforGeeks, and AtCoder',
      icon: FaChartLine,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-gray-800/50" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          <span className="text-gradient">Achievements</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-12"
        ></motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 shadow-lg text-center"
              >
                <motion.div
                  initial={{ rotate: -180, scale: 0 }}
                  animate={isInView ? { rotate: 0, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4"
                >
                  <IconComponent />
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-3xl font-bold text-gradient mb-2"
                >
                  {stat.value}
                </motion.h3>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Coding Platforms */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 shadow-lg overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${achievement.color} opacity-10 rounded-full blur-3xl`}></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={isInView ? { scale: 1, rotate: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                        className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-xl flex items-center justify-center text-white text-3xl shadow-lg`}
                      >
                        <IconComponent />
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{achievement.platform}</h3>
                        <p className="text-gray-400">@{achievement.username}</p>
                      </div>
                    </div>
                    <a
                      href={achievement.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {achievement.platform === 'Codeforces' && (
                      <>
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                          className="bg-gray-700/50 rounded-lg p-4"
                        >
                          <p className="text-gray-400 text-sm mb-1">Max Rating</p>
                          <p className="text-2xl font-bold text-blue-400">{achievement.stats.maxRating}</p>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: 0.5 + index * 0.2 }}
                          className="bg-gray-700/50 rounded-lg p-4"
                        >
                          <p className="text-gray-400 text-sm mb-1">Rank</p>
                          <p className="text-2xl font-bold text-yellow-400">{achievement.stats.rank}</p>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                          className="bg-gray-700/50 rounded-lg p-4 col-span-2"
                        >
                          <p className="text-gray-400 text-sm mb-1">Problems Solved</p>
                          <p className="text-2xl font-bold text-green-400">{achievement.stats.problemsSolved}+</p>
                        </motion.div>
                      </>
                    )}
                    {achievement.platform === 'CodeChef' && (
                      <>
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                          className="bg-gray-700/50 rounded-lg p-4"
                        >
                          <p className="text-gray-400 text-sm mb-1">Max Rating</p>
                          <p className="text-2xl font-bold text-orange-400">{achievement.stats.maxRating}</p>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: 0.5 + index * 0.2 }}
                          className="bg-gray-700/50 rounded-lg p-4"
                        >
                          <p className="text-gray-400 text-sm mb-1">Rank</p>
                          <p className="text-2xl font-bold text-yellow-400">{achievement.stats.rank}</p>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                          className="bg-gray-700/50 rounded-lg p-4 col-span-2"
                        >
                          <p className="text-gray-400 text-sm mb-1">Problems Solved</p>
                          <p className="text-2xl font-bold text-green-400">{achievement.stats.problemsSolved}+</p>
                        </motion.div>
                      </>
                    )}
                    {achievement.platform === 'LeetCode' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                        className="bg-gray-700/50 rounded-lg p-4 col-span-2"
                      >
                        <p className="text-gray-400 text-sm mb-1">Status</p>
                        <p className="text-xl font-bold text-green-400">Active Problem Solver</p>
                        <p className="text-gray-300 text-sm mt-2">Numerous algorithmic problems solved</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Achievements List */}
                  <div className="space-y-2">
                    {achievement.achievements.map((item, itemIndex) => (
                      <motion.div
                        key={itemIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.8 + index * 0.2 + itemIndex * 0.1 }}
                        className="flex items-center gap-2 text-gray-300"
                      >
                        <FaTrophy className="text-yellow-400 text-sm" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Other Achievements */}
        <div className="grid md:grid-cols-3 gap-6">
          {otherAchievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 shadow-lg text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.15 }}
                  className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-lg`}
                >
                  <IconComponent />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                <p className="text-gray-400 text-sm">{achievement.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

