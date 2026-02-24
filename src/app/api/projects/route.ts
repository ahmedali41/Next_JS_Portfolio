import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET() {
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching projects:", error);
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 },
      );
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ success: true, data: [] });
    }

    const projects = data.map((project) => ({
      id: project.id,
      title: project.title,
      description: project.description,
      fullDescription: project.full_description,
      technologies: project.technologies || [],
      features: project.features || [],
      liveUrl: project.live_url,
      githubUrl: project.github_url,
      imageUrl: project.image_url,
      featured: project.featured,
      createdAt: project.created_at,
    }));

    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
