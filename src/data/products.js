export const products = [
  {
    id: 1,
    title: "Premium Wireless Headphones",
    price: 299.99,
    category: "Electronics",
    description: "Experience crystal clear sound with our flagship wireless headphones. Features active noise cancellation and 40-hour battery life.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.8, count: 120 },
    new: true
  },
  {
    id: 2,
    title: "Minimalist Leather Watch",
    price: 150.00,
    category: "Accessories",
    description: "A timeless design that fits any occasion. Genuine Italian leather strap and Swiss movement.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.5, count: 85 }
  },
  {
    id: 3,
    title: "Ergonomic Office Chair",
    price: 450.00,
    category: "Furniture",
    description: "Work in comfort with adjustable lumbar support and breathable mesh material.",
    image: "https://images.unsplash.com/photo-1505843490701-5be5d0b19d58?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.9, count: 42 },
    new: true
  },
  {
    id: 4,
    title: "Eco-Friendly Yoga Mat",
    price: 45.00,
    category: "Fitness",
    description: "Non-slip surface made from sustainable natural rubber. Perfect for all types of yoga.",
    image: "https://images.unsplash.com/photo-1518611012118-2969c63b03b8?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.2, count: 210 }
  },
  {
    id: 5,
    title: "Professional DSLR Camera",
    price: 1299.99,
    category: "Electronics",
    description: "Capture stunning photos and 4K videos with this high-performance camera. Includes a 24-70mm lens kit.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.7, count: 76 }
  },
  {
    id: 6,
    title: "Smart Kitchen Scales",
    price: 35.00,
    category: "Home",
    description: "Precision measurements with bluetooth connectivity to your favorite recipe app.",
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.4, count: 150 }
  },
  {
    id: 7,
    title: "Organic Cotton T-Shirt",
    price: 25.00,
    category: "Apparel",
    description: "Soft, breathable, and sustainably sourced. The perfect everyday basic.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.6, count: 320 }
  },
  {
    id: 8,
    title: "Modern Glass Desk Lamp",
    price: 85.00,
    category: "Furniture",
    description: "Elegant lighting for your workspace with adjustable brightness and color temperature.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.3, count: 94 }
  }
];

export const categories = ["All", ...new Set(products.map(p => p.category))];
