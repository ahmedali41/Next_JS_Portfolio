import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { personalInfo } from "@/data/portfolio";

export async function GET() {
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("about_section")
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json({ success: true, data: personalInfo });
    }

    const about = {
      name: data.name,
      title: data.title,
      tagline: data.tagline,
      bio: data.bio,
      email: data.email,
      github: data.github,
      linkedin: data.linkedin,
      location: data.location,
      availability: data.availability,
    };

    return NextResponse.json({ success: true, data: about });
  } catch (error) {
    console.error("Error fetching about:", error);

    return NextResponse.json({ success: true, data: personalInfo });
  }
}
