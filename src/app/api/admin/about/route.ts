import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { verifyAdminToken } from "@/lib/auth";

export async function GET() {
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("about_section")
      .select("*")
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json({ success: true, data: null });
      }
      console.error("Error fetching about section:", error);
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error fetching about section:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const authError = await verifyAdminToken(request);
    if (authError) return authError;

    const body = await request.json();
    const supabase = getSupabaseServerClient();

    const { data, error } = await supabase
      .from("about_section")
      .insert({
        name: body.name,
        title: body.title,
        tagline: body.tagline,
        bio: body.bio,
        email: body.email,
        github: body.github,
        linkedin: body.linkedin,
        location: body.location,
        availability: body.availability,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error creating about section:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authError = await verifyAdminToken(request);
    if (authError) return authError;

    const body = await request.json();
    const supabase = getSupabaseServerClient();

    const { data, error } = await supabase
      .from("about_section")
      .update({
        name: body.name,
        title: body.title,
        tagline: body.tagline,
        bio: body.bio,
        email: body.email,
        github: body.github,
        linkedin: body.linkedin,
        location: body.location,
        availability: body.availability,
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error updating about section:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
