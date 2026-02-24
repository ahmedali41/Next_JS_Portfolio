"use client";

import { useEffect, useState } from "react";
import { FiEdit, FiTrash2, FiPlus, FiFolder } from "react-icons/fi";

interface Skill {
  id: string;
  category_id: string;
  name: string;
  icon?: string;
  level?: number;
}

interface SkillCategory {
  id: string;
  name: string;
  skills: Skill[];
}

export default function SkillsPage() {
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<SkillCategory | null>(
    null,
  );
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [categoryName, setCategoryName] = useState("");
  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState(50);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        setLoading(false);
        return;
      }
      const response = await fetch("/api/admin/skills", {
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => ({ json: () => ({ data: [] }) }));

      const data = await response.json();
      setCategories(data.data || []);
    } catch (error) {
      console.error("Error fetching skills:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("adminToken");
      const url = editingCategory ? "/api/admin/skills" : "/api/admin/skills";
      const method = editingCategory ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: "category",
          name: categoryName,
          ...(editingCategory && { id: editingCategory.id }),
        }),
      });

      if (response.ok) {
        fetchSkills();
        closeCategoryModal();
      }
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  const handleSkillSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("adminToken");
      const url = editingSkill ? "/api/admin/skills" : "/api/admin/skills";
      const method = editingSkill ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: "skill",
          name: skillName,
          level: skillLevel,
          categoryId: selectedCategoryId,
          ...(editingSkill && { id: editingSkill.id }),
        }),
      });

      if (response.ok) {
        fetchSkills();
        closeSkillModal();
      }
    } catch (error) {
      console.error("Error saving skill:", error);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Delete this category and all its skills?")) return;

    try {
      const token = localStorage.getItem("adminToken");
      await fetch(`/api/admin/skills?id=${id}&type=category`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSkills();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("Delete this skill?")) return;

    try {
      const token = localStorage.getItem("adminToken");
      await fetch(`/api/admin/skills?id=${id}&type=skill`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSkills();
    } catch (error) {
      console.error("Error deleting skill:", error);
    }
  };

  const openCategoryModal = (category?: SkillCategory) => {
    if (category) {
      setEditingCategory(category);
      setCategoryName(category.name);
    } else {
      setEditingCategory(null);
      setCategoryName("");
    }
    setShowCategoryModal(true);
  };

  const closeCategoryModal = () => {
    setShowCategoryModal(false);
    setEditingCategory(null);
  };

  const openSkillModal = (categoryId: string, skill?: Skill) => {
    setSelectedCategoryId(categoryId);
    if (skill) {
      setEditingSkill(skill);
      setSkillName(skill.name);
      setSkillLevel(skill.level || 50);
    } else {
      setEditingSkill(null);
      setSkillName("");
      setSkillLevel(50);
    }
    setShowSkillModal(true);
  };

  const closeSkillModal = () => {
    setShowSkillModal(false);
    setEditingSkill(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-white"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Skills
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-1">
            Manage your skills and categories
          </p>
        </div>
        <button
          onClick={() => openCategoryModal()}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
        >
          <FiPlus />
          Add Category
        </button>
      </div>

      <div className="space-y-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <FiFolder className="text-zinc-400" />
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                  {category.name}
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openSkillModal(category.id)}
                  className="flex items-center gap-1 px-3 py-1 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <FiPlus size={16} />
                  Add Skill
                </button>
                <button
                  onClick={() => openCategoryModal(category)}
                  aria-label="Edit category"
                  className="p-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDeleteCategory(category.id)}
                  aria-label="Delete category"
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.skills?.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-zinc-900 dark:text-white">
                      {skill.name}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                      Level: {skill.level || 0}%
                    </p>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <button
                      onClick={() => openSkillModal(category.id, skill)}
                      aria-label="Edit skill"
                      className="p-1 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded"
                    >
                      <FiEdit size={14} />
                    </button>
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      aria-label="Delete skill"
                      className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {(!category.skills || category.skills.length === 0) && (
              <p className="text-zinc-500 dark:text-zinc-400 text-center py-4">
                No skills in this category yet
              </p>
            )}
          </div>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-zinc-500 dark:text-zinc-400">
            No skill categories yet. Add one!
          </p>
        </div>
      )}

      {showCategoryModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-xl max-w-md w-full p-6 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
              {editingCategory ? "Edit Category" : "Add Category"}
            </h2>
            <form onSubmit={handleCategorySubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="e.g., Frontend, Backend"
                  aria-label="Category name"
                  className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-zinc-500 focus:border-transparent"
                  required
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeCategoryModal}
                  className="px-4 py-2 text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100"
                >
                  {editingCategory ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showSkillModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-xl max-w-md w-full p-6 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
              {editingSkill ? "Edit Skill" : "Add Skill"}
            </h2>
            <form onSubmit={handleSkillSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Skill Name
                </label>
                <input
                  type="text"
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  placeholder="e.g., React, Node.js"
                  aria-label="Skill name"
                  className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-zinc-500 focus:border-transparent"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Level: {skillLevel}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(Number(e.target.value))}
                  aria-label="Skill level"
                  className="w-full"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeSkillModal}
                  className="px-4 py-2 text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100"
                >
                  {editingSkill ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
