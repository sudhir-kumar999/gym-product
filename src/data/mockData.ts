import { Product, Review, Trainer } from '../types';

export const products = [
  // Equipment
  ...Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    name: `Equipment Product ${i + 1}`,
    image: `https://source.unsplash.com/600x400/?gym,equipment,${i}`,
    description: `This is a premium gym equipment product #${i + 1}. Built with high-grade materials, ergonomic design, and safety features. Perfect for home and commercial gyms. Features include adjustable settings, anti-slip grips, and a 2-year warranty.`,
    price: 100 + i * 10,
    category: "Equipment",
    rating: (Math.random() * 2 + 3).toFixed(1),
    reviews: Math.floor(Math.random() * 200 + 10),
    inStock: i % 3 !== 0,
    comments: [
      { user: "UserA", rating: 5, text: "Excellent build quality!" },
      { user: "UserB", rating: 4, text: "Very useful for my workouts." }
    ]
  })),
  // Supplements (with subcategories)
  ...Array.from({ length: 25 }, (_, i) => {
    const subcategories = ["Protein", "Pre-Workout", "Vitamins", "Creatine", "BCAAs"];
    const sub = subcategories[i % subcategories.length];
    return {
      id: 26 + i,
      name: `${sub} Supplement ${i + 1}`,
      image: `https://source.unsplash.com/600x400/?supplement,${sub},${i}`,
      description: `High-quality ${sub.toLowerCase()} supplement #${i + 1}. Formulated for maximum absorption and results. Lab-tested, safe, and recommended by trainers. Each serving provides essential nutrients for muscle growth, recovery, and overall health.`,
      price: 20 + i * 3,
      category: "Supplements",
      subcategory: sub,
      rating: (Math.random() * 2 + 3).toFixed(1),
      reviews: Math.floor(Math.random() * 200 + 10),
      inStock: i % 4 !== 0,
      comments: [
        { user: "UserC", rating: 5, text: "Great taste and results!" },
        { user: "UserD", rating: 4, text: "Noticeable improvement in performance." }
      ]
    };
  }),
  // Apparel
  ...Array.from({ length: 25 }, (_, i) => ({
    id: 51 + i,
    name: `Apparel Product ${i + 1}`,
    image: `https://source.unsplash.com/600x400/?gym,apparel,${i}`,
    description: `High-performance workout apparel #${i + 1}. Breathable, moisture-wicking, and stylish. Designed for comfort and durability during intense training sessions. Available in multiple sizes and colors.`,
    price: 30 + i * 2,
    category: "Apparel",
    rating: (Math.random() * 2 + 3).toFixed(1),
    reviews: Math.floor(Math.random() * 200 + 10),
    inStock: i % 5 !== 0,
    comments: [
      { user: "UserE", rating: 5, text: "Super comfortable!" },
      { user: "UserF", rating: 4, text: "Looks great and fits well." }
    ]
  })),
  // Accessories
  ...Array.from({ length: 25 }, (_, i) => ({
    id: 76 + i,
    name: `Accessory Product ${i + 1}`,
    image: `https://source.unsplash.com/600x400/?gym,accessory,${i}`,
    description: `Essential gym accessory #${i + 1}. Durable, lightweight, and easy to use. Perfect for enhancing your workout experience and keeping your gear organized.`,
    price: 10 + i * 1.5,
    category: "Accessories",
    rating: (Math.random() * 2 + 3).toFixed(1),
    reviews: Math.floor(Math.random() * 200 + 10),
    inStock: i % 6 !== 0,
    comments: [
      { user: "UserG", rating: 5, text: "Very handy and well-made." },
      { user: "UserH", rating: 4, text: "Good value for money." }
    ]
  })),
];

export const reviews: Review[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    comment: "Amazing quality equipment! The dumbbells feel solid and the adjustable feature is perfect for my home gym.",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 2,
    name: "Mike Chen",
    rating: 4,
    comment: "Great protein powder, mixes well and tastes fantastic. Definitely noticed improvements in my recovery.",
    avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 3,
    name: "Lisa Rodriguez",
    rating: 5,
    comment: "The workout apparel is incredibly comfortable and the quality is outstanding. Highly recommend!",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
  }
];

export const trainers: Trainer[] = [
  {
    id: 1,
    name: "Alex Thompson",
    specialty: "Strength Training",
    experience: "8 years",
    image: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=300",
    bio: "Certified strength and conditioning specialist with expertise in powerlifting and functional training."
  },
  {
    id: 2,
    name: "Maria Santos",
    specialty: "Nutrition & Wellness",
    experience: "6 years",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300",
    bio: "Registered dietitian and wellness coach specializing in sports nutrition and lifestyle optimization."
  },
  {
    id: 3,
    name: "David Kim",
    specialty: "CrossFit & HIIT",
    experience: "5 years",
    image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=300",
    bio: "Level 2 CrossFit trainer with a passion for high-intensity functional movements and metabolic conditioning."
  }
];