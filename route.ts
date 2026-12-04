import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviews, products } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { productId, authorName, rating, title, comment } = body;

    if (!productId || !authorName || !rating || !title || !comment) {
      return NextResponse.json(
        { success: false, message: "Sharh uchun barcha maydonlarni to'ldiring!" },
        { status: 400 }
      );
    }

    const [newReview] = await db.insert(reviews).values({
      productId: parseInt(String(productId), 10),
      authorName: String(authorName).trim(),
      authorAvatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(authorName)}`,
      rating: Math.min(5, Math.max(1, parseInt(String(rating), 10))),
      verifiedPurchase: true,
      title: String(title).trim(),
      comment: String(comment).trim(),
      likes: 0,
    }).returning();

    // Update product rating and review count
    await db
      .update(products)
      .set({
        reviewCount: sql`${products.reviewCount} + 1`,
      })
      .where(eq(products.id, parseInt(String(productId), 10)));

    return NextResponse.json({
      success: true,
      message: "Fikr-mulohazangiz uchun tashakkur!",
      review: newReview,
    });
  } catch (error) {
    console.error("Create review error:", error);
    return NextResponse.json({ success: false, message: "Sharh qoldirishda xatolik" }, { status: 500 });
  }
}
