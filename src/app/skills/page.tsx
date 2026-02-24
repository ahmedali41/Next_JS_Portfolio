"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SkillBar from "@/components/SkillBar";
import { skillsData } from "@/data/portfolio";
import { SkillCategory, Skill } from "@/types";

export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await fetch("/api/skills");
      const data = await response.json();

      if (data.success && data.data && data.data.length > 0) {
        setSkills(data.data);
      } else {
        setSkills(skillsData);
      }
    } catch (error) {
      console.error("Error fetching skills:", error);

      setSkills(skillsData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-16">
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
              My Skills
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              I have experience with a wide range of technologies and
              continuously learning new things.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  className="bg-white dark:bg-zinc-800 p-8 rounded-2xl"
                >
                  <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-6">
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
              Tools I Use
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "VS Code",
              "Git",
              "GitHub",
              "Docker",
              "Figma",
              "Postman",
              "MongoDB Compass",
              "TablePlus",
              "Vercel",
              "Netlify",
            ].map((tool, index) => (
              <motion.span
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full text-sm font-medium"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Always Learning
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Technology is constantly evolving, and I'm always learning new
              skills and keeping up with the latest trends.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
