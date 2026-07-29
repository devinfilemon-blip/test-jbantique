import { prisma } from "./db";

export interface Review {
  id: string;
  src: string;
  alt: string;
  sortOrder: number;
  createdAt: string;
}

export type ReviewInput = Pick<Review, "src" | "alt"> & {
  sortOrder?: number;
};

function rowToReview(row: {
  id: string;
  src: string;
  alt: string;
  sortOrder: number;
  createdAt: Date;
}): Review {
  return {
    id: row.id,
    src: row.src,
    alt: row.alt,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function getReviews(): Promise<Review[]> {
  try {
    console.log("[REVIEWS] Starting getReviews");

    const rows = await prisma.review.findMany({
      orderBy: { sortOrder: "asc" },
    });

    console.log("[REVIEWS] Query successful");
    console.log("[REVIEWS] Count:", rows.length);

    const reviews = rows.map(rowToReview);

    console.log("[REVIEWS] Mapping successful");

    return reviews;
  } catch (error) {
    console.error("[REVIEWS] ERROR:", error);
    throw error;
  }
}

export async function createReview(input: ReviewInput): Promise<Review> {
  const count = await prisma.review.count();
  const row = await prisma.review.create({
    data: {
      id: crypto.randomUUID(),
      src: input.src.trim(),
      alt: input.alt.trim(),
      sortOrder: input.sortOrder ?? count,
    },
  });
  return rowToReview(row);
}

export async function updateReview(
  id: string,
  input: Partial<ReviewInput>
): Promise<Review | null> {
  try {
    const row = await prisma.review.update({
      where: { id },
      data: {
        ...(input.src !== undefined ? { src: input.src.trim() } : {}),
        ...(input.alt !== undefined ? { alt: input.alt.trim() } : {}),
        ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}),
      },
    });
    return rowToReview(row);
  } catch {
    return null;
  }
}

export async function deleteReview(id: string): Promise<boolean> {
  try {
    await prisma.review.delete({ where: { id } });
    const remaining = await prisma.review.findMany({ orderBy: { sortOrder: "asc" } });
    await Promise.all(
      remaining.map((review, index) =>
        prisma.review.update({
          where: { id: review.id },
          data: { sortOrder: index },
        })
      )
    );
    return true;
  } catch {
    return false;
  }
}

export async function reorderReviews(ids: string[]): Promise<Review[]> {
  const reviews = await getReviews();
  const byId = new Map(reviews.map((r) => [r.id, r]));
  const reordered: Review[] = [];

  ids.forEach((id, index) => {
    const review = byId.get(id);
    if (review) {
      reordered.push({ ...review, sortOrder: index });
      byId.delete(id);
    }
  });

  byId.forEach((review) => {
    reordered.push({ ...review, sortOrder: reordered.length });
  });

  await Promise.all(
    reordered.map((review) =>
      prisma.review.update({
        where: { id: review.id },
        data: { sortOrder: review.sortOrder },
      })
    )
  );

  return reordered;
}
