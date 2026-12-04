export interface ProductSpec {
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
}

export interface ProductItem {
  id: number;
  slug: string;
  name: string;
  tagline: string | null;
  category: string;
  price: string;
  originalPrice: string | null;
  rating: string | null;
  reviewCount: number | null;
  stock: number;
  badge: string | null;
  primaryImage: string;
  images: string[];
  description: string;
  specs: ProductSpec;
  features: string[];
  inTheBox: string[];
  isFeatured: boolean | null;
  isTrending: boolean | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
  selectedColor?: string;
}

export interface PromoCodeItem {
  id: number;
  code: string;
  discountPercent: number;
  discountAmount: string | null;
  minOrderAmount: string | null;
  maxDiscount: string | null;
  usageLimit: number | null;
  usedCount: number | null;
  isActive: boolean | null;
  description: string | null;
  validUntil: string | null;
  createdAt?: string;
}

export interface OrderItem {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  customerNotes: string | null;
  items: Array<{
    productId: number;
    slug?: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    specsSummary?: string;
  }>;
  subtotal: string;
  discount: string | null;
  promoCodeUsed: string | null;
  shippingFee: string | null;
  total: string;
  paymentMethod: string;
  status: "pending" | "processing" | "assembled" | "shipped" | "delivered" | "cancelled";
  trackingCode: string | null;
  createdAt: string;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  orders: OrderItem[];
  customerTier: "VIP Cyber Titan" | "Cyber Vanguard" | "Standard Pioneer";
  notes?: string;
}

export interface AdminUser {
  id: number;
  username: string;
  fullName: string;
  role: "super_admin" | "manager" | "engineer" | "operator";
  code: string;
  email: string;
  avatar: string | null;
  status: "active" | "inactive";
  createdAt: string;
}

export interface ReviewItem {
  id: number;
  productId: number;
  authorName: string;
  authorAvatar: string | null;
  rating: number;
  verifiedPurchase: boolean | null;
  title: string;
  comment: string;
  likes: number | null;
  createdAt: string;
}
