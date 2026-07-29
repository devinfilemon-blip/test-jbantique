import { NextResponse } from "next/server";
import { validateReviewInput } from "@/lib/admin-review";
import { isAuthenticated } from "@/lib/auth";
import { createReview, getReviews } from "@/lib/reviews";

export async function GET() {
  const reviews = await getReviews();
  return NextResponse.json(reviews);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const error = validateReviewInput(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const review = await createReview({
      src: body.src,
      alt: body.alt,
      sortOrder: body.sortOrder,
    });

    return NextResponse.json(review, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
  }
}
