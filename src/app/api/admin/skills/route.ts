import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { verifyAdminToken } from "@/lib/auth";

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

    const categoriesWithSkills =
      categories?.map((cat) => ({
        ...cat,
        skills: skills?.filter((skill) => skill.category_id === cat.id) || [],
      })) || [];

    return NextResponse.json({ success: true, data: categoriesWithSkills });
  } catch (error) {
    console.error("Error fetching skills:", error);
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

    if (body.type === "category") {
      const { data, error } = await supabase
        .from("skill_categories")
        .insert([{ name: body.name }])
        .select()
        .single();

      if (error) {
        return NextResponse.json(
          { success: false, message: error.message },
          { status: 500 },
        );
      }
      return NextResponse.json({ success: true, data });
    } else {
      const { data, error } = await supabase
        .from("skills")
        .insert([
          {
            category_id: body.categoryId,
            name: body.name,
            icon: body.icon,
            level: body.level || 50,
          },
        ])
        .select()
        .single();

      if (error) {
        return NextResponse.json(
          { success: false, message: error.message },
          { status: 500 },
        );
      }
      return NextResponse.json({ success: true, data });
    }
  } catch (error) {
    console.error("Error creating skill:", error);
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

    if (body.type === "category") {
      const { data, error } = await supabase
        .from("skill_categories")
        .update({ name: body.name, updated_at: new Date().toISOString() })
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
    } else {
      const { data, error } = await supabase
        .from("skills")
        .update({
          name: body.name,
          icon: body.icon,
          level: body.level,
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
    }
  } catch (error) {
    console.error("Error updating skill:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const authError = await verifyAdminToken(request);
    if (authError) return authError;

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const type = searchParams.get("type");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID is required" },
        { status: 400 },
      );
    }

    const supabase = getSupabaseServerClient();

    if (type === "category") {
      const { error } = await supabase
        .from("skill_categories")
        .delete()
        .eq("id", id);

      if (error) {
        return NextResponse.json(
          { success: false, message: error.message },
          { status: 500 },
        );
      }
    } else {
      const { error } = await supabase.from("skills").delete().eq("id", id);

      if (error) {
        return NextResponse.json(
          { success: false, message: error.message },
          { status: 500 },
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting skill:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
