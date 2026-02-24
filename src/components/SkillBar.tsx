"use client";

import { motion } from "framer-motion";
import { Skill } from "@/types";

interface SkillBarProps {
  skill: Skill;
  index: number;
}

export default function SkillBar({ skill, index }: SkillBarProps) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {skill.name}
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className="h-full bg-zinc-900 dark:bg-white rounded-full"
        />
      </div>
    </div>
  );
}
