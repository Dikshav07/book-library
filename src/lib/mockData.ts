import { Book } from "@/components/BookCard";

export const mockBooks: Book[] = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 24.99,
    genre: "Fiction",
    rating: 4.5,
    reviews: 1247,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived."
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    price: 27.99,
    genre: "Self-Help",
    rating: 4.8,
    reviews: 3421,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones. No matter your goals, Atomic Habits offers a proven framework for improving every day."
  },
  {
    id: "3",
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 28.99,
    genre: "Sci-Fi",
    rating: 4.7,
    reviews: 2156,
    image: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=400&h=600&fit=crop",
    description: "A lone astronaut must save the earth from disaster in this incredible new science-based thriller from the author of The Martian."
  },
  {
    id: "4",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 22.99,
    genre: "Finance",
    rating: 4.6,
    reviews: 1893,
    image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop",
    description: "Timeless lessons on wealth, greed, and happiness doing well with money isn't necessarily about what you know."
  },
  {
    id: "5",
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    price: 26.99,
    genre: "Mystery",
    rating: 4.4,
    reviews: 4521,
    image: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400&h=600&fit=crop",
    description: "A beautiful and heartbreaking coming of age story about a young girl raising herself in the marshes of the deep South."
  },
  {
    id: "6",
    title: "Educated",
    author: "Tara Westover",
    price: 25.99,
    genre: "Biography",
    rating: 4.7,
    reviews: 2987,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    description: "A memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University."
  },
  {
    id: "7",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: 23.99,
    genre: "Thriller",
    rating: 4.3,
    reviews: 3156,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    description: "A woman's act of violence against her husband-and of the therapist obsessed with uncovering her motive."
  },
  {
    id: "8",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 29.99,
    genre: "History",
    rating: 4.6,
    reviews: 5234,
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&h=600&fit=crop",
    description: "A Brief History of Humankind. From a renowned historian comes a groundbreaking narrative of humanity's creation."
  },
];

export const genres = ["All", "Fiction", "Self-Help", "Sci-Fi", "Finance", "Mystery", "Biography", "Thriller", "History"];
