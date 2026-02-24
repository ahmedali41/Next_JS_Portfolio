import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET() {
  try {
    const supabase = getSupabaseServerClient();

    const { data: categories, error: catError } = await supabase
      .from("skill_categories")
      .select("*")
      .order("created_at", { ascending: true });

    if (catError) {
      console.error("Error fetching categories:", catError);
      return NextResponse.json(
        { success: false, message: catError.message },
        { status: 500 },
      );
    }

    const { data: skills, error: skillError } = await supabase
      .from("skills")
      .select("*")
      .order("created_at", { ascending: true });

    if (skillError) {
      console.error("Error fetching skills:", skillError);
      return NextResponse.json(
        { success: false, message: skillError.message },
        { status: 500 },
      );
    }

    if (!categories || categories.length === 0) {
      return NextResponse.json({ success: true, data: [] });
    }

    const categoriesWithSkills = categories.map((cat) => ({
      name: cat.name,
      skills: (skills || [])
        .filter((skill) => skill.category_id === cat.id)
        .map((skill) => ({
          name: skill.name,
          icon: skill.icon,
          level: skill.level,
        })),
    }));

    return NextResponse.json({ success: true, data: categoriesWithSkills });
  } catch (error) {
    console.error("Error fetching skills:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
