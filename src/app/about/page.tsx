"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCode, FaLightbulb, FaUsers } from "react-icons/fa";
import Button from "@/components/Button";
import SkillBar from "@/components/SkillBar";
import { personalInfo, skillsData } from "@/data/portfolio";
import { SkillCategory, Skill } from "@/types";

interface AboutData {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  availability: string;
}

export default function AboutPage() {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [skills, setSkills] = useState<SkillCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const aboutResponse = await fetch("/api/about");
      const aboutResult = await aboutResponse.json();

      if (aboutResult.success && aboutResult.data) {
        setAboutData(aboutResult.data);
      } else {
        setAboutData(personalInfo);
      }

      const skillsResponse = await fetch("/api/skills");
      const skillsResult = await skillsResponse.json();

      if (
        skillsResult.success &&
        skillsResult.data &&
        skillsResult.data.length > 0
      ) {
        setSkills(skillsResult.data);
      } else {
        setSkills(skillsData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setAboutData(personalInfo);
      setSkills(skillsData);
    } finally {
      setLoading(false);
    }
  };

  const info = aboutData || personalInfo;

  return (
    <div className="pt-16">
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <div className="w-full h-96 bg-linear-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700 rounded-3xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">👨‍💻</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
                About Me
              </h1>
              <h2 className="text-xl text-zinc-600 dark:text-zinc-400 mb-6">
                {info.title}
              </h2>
              <div className="space-y-4 text-zinc-600 dark:text-zinc-400 whitespace-pre-line">
                {info.bio.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  {info.availability}
                </div>
                <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <span>📍</span>
                  {info.location}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              My Skills
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              I continuously learn and improve my skills in various technologies
              to deliver the best solutions.
            </p>
          </motion.div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-white"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skills.map((category, categoryIndex) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: categoryIndex * 0.1 }}
                  className="bg-white dark:bg-zinc-800 p-6 rounded-2xl"
                >
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-6">
                    {category.name}
                  </h3>
                  {(category.skills as Skill[]).map(
                    (skill: Skill, skillIndex: number) => (
                      <SkillBar
                        key={skill.name}
                        skill={skill}
                        index={skillIndex}
                      />
                    ),
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              My Development Philosophy
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8"
            >
              <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaCode className="text-2xl text-zinc-900 dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                Clean Code
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                I write clean, maintainable, and well-documented code that
                others can understand and work with.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8"
            >
              <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaLightbulb className="text-2xl text-zinc-900 dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                Simple Solutions
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                I believe in simple, elegant solutions that solve complex
                problems without unnecessary complexity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-8"
            >
              <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-2xl text-zinc-900 dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                User Focus
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                I prioritize user experience and create applications that are
                intuitive and accessible to everyone.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w- px-4 sm:px-67xl mx-auto lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Want to Work Together?
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-8">
              I'm always open to discussing new projects and opportunities.
              Let's connect!
            </p>
            <a href="/contact">
              <Button size="lg">Get In Touch</Button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
