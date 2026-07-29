import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { deleteReview, updateReview } from "@/lib/reviews";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();

    if (body.src !== undefined && !body.src?.trim()) {
      return NextResponse.json({ error: "Review screenshot is required" }, { status: 400 });
    }
    if (body.alt !== undefined && !body.alt?.trim()) {
      return NextResponse.json({ error: "Alt text / description is required" }, { status: 400 });
    }

    const review = await updateReview(id, body);
    if (!review) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    return NextResponse.json(review);
  } catch {
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const deleted = await deleteReview(id);
    if (!deleted) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}
