import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { reorderReviews } from "@/lib/reviews";

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!Array.isArray(body.ids)) {
      return NextResponse.json({ error: "ids array is required" }, { status: 400 });
    }

    const reviews = await reorderReviews(body.ids as string[]);
    return NextResponse.json(reviews);
  } catch {
    return NextResponse.json({ error: "Failed to reorder reviews" }, { status: 500 });
  }
}
