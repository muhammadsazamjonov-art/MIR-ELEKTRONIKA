import { pgTable, serial, text, numeric, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";

export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  fullName: text("full_name").notNull(),
  role: text("role").notNull().default("super_admin"), // 'super_admin' | 'manager' | 'engineer' | 'operator'
  code: text("code").notNull().default("2013404"),
  email: text("email").notNull(),
  avatar: text("avatar"),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon"),
  itemCount: integer("item_count").default(0),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline"),
  category: text("category").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: numeric("original_price", { precision: 10, scale: 2 }),
  rating: numeric("rating", { precision: 3, scale: 1 }).default("4.8"),
  reviewCount: integer("review_count").default(0),
  stock: integer("stock").notNull().default(10),
  badge: text("badge"), // 'Bestseller', 'AI Neural Core', 'New Gen', 'Cyber Rare', 'Limited Edition'
  primaryImage: text("primary_image").notNull(),
  images: jsonb("images").$type<string[]>().default([]),
  description: text("description").notNull(),
  specs: jsonb("specs").$type<{
    aiChip?: string;
    batteryLife?: string;
    payload?: string;
    speed?: string;
    sensors?: string;
    connectivity?: string;
    weight?: string;
    warranty?: string;
    degreeOfFreedom?: string;
    os?: string;
    dimensions?: string;
    motorType?: string;
    audioSystem?: string;
    waterproof?: string;
  }>().default({}),
  features: jsonb("features").$type<string[]>().default([]),
  inTheBox: jsonb("in_the_box").$type<string[]>().default([]),
  isFeatured: boolean("is_featured").default(false),
  isTrending: boolean("is_trending").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const promoCodes = pgTable("promo_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  discountPercent: integer("discount_percent").notNull().default(10),
  discountAmount: numeric("discount_amount", { precision: 10, scale: 2 }),
  minOrderAmount: numeric("min_order_amount", { precision: 10, scale: 2 }).default("0"),
  maxDiscount: numeric("max_discount", { precision: 10, scale: 2 }),
  usageLimit: integer("usage_limit").default(100),
  usedCount: integer("used_count").default(0),
  isActive: boolean("is_active").default(true),
  description: text("description"),
  validUntil: timestamp("valid_until"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerAddress: text("customer_address").notNull(),
  customerCity: text("customer_city").notNull(),
  customerNotes: text("customer_notes"),
  items: jsonb("items").$type<Array<{
    productId: number;
    slug?: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    specsSummary?: string;
  }>>().notNull(),
  subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull(),
  discount: numeric("discount", { precision: 10, scale: 2 }).default("0"),
  promoCodeUsed: text("promo_code_used"),
  shippingFee: numeric("shipping_fee", { precision: 10, scale: 2 }).default("0"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: text("payment_method").notNull().default("card"),
  status: text("status").notNull().default("pending"), // 'pending' | 'processing' | 'assembled' | 'shipped' | 'delivered' | 'cancelled'
  trackingCode: text("tracking_code"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  authorName: text("author_name").notNull(),
  authorAvatar: text("author_avatar"),
  rating: integer("rating").notNull().default(5),
  verifiedPurchase: boolean("verified_purchase").default(true),
  title: text("title").notNull(),
  comment: text("comment").notNull(),
  likes: integer("likes").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Admin = typeof admins.$inferSelect;
export type NewAdmin = typeof admins.$inferInsert;
export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type PromoCode = typeof promoCodes.$inferSelect;
export type NewPromoCode = typeof promoCodes.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
export type Category = typeof categories.$inferSelect;
