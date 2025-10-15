import { Navbar } from "@/components/Navbar";
import { BookCard } from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { mockBooks } from "@/lib/mockData";
import { useState } from "react";
import { Book } from "@/components/BookCard";
import { useNavigate } from "react-router-dom";
import { Sparkles, TrendingUp, Award } from "lucide-react";
import { toast } from "sonner";

const Home = () => {
  const [cart, setCart] = useState<Book[]>([]);
  const navigate = useNavigate();

  const handleAddToCart = (book: Book) => {
    setCart([...cart, book]);
    toast.success(`${book.title} added to cart!`);
  };

  const featuredBooks = mockBooks.slice(0, 4);
  const recommendedBooks = mockBooks.slice(4, 8);

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartItemCount={cart.length} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary-foreground">
              Discover Your Next
              <span className="block bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
                Great Read
              </span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90">
              Explore thousands of books, curated recommendations, and exclusive deals
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button 
                size="lg" 
                variant="hero"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                onClick={() => navigate("/catalog")}
              >
                Browse Catalog
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => navigate("/auth")}
              >
                Get Personalized Picks
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&h=900&fit=crop&q=20')] opacity-10 mix-blend-overlay"></div>
      </section>

      {/* Featured Books */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Personalized Recommendations */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="h-6 w-6 text-accent" />
            <h2 className="text-3xl font-bold">Recommended For You</h2>
          </div>
          <p className="text-muted-foreground mb-8">
            Based on your reading history and preferences
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedBooks.map((book) => (
              <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Award className="h-12 w-12 text-accent mb-4" />
              <h3 className="text-4xl font-bold text-primary mb-2">50,000+</h3>
              <p className="text-muted-foreground">Books Available</p>
            </div>
            <div className="flex flex-col items-center">
              <Sparkles className="h-12 w-12 text-accent mb-4" />
              <h3 className="text-4xl font-bold text-primary mb-2">100,000+</h3>
              <p className="text-muted-foreground">Happy Readers</p>
            </div>
            <div className="flex flex-col items-center">
              <TrendingUp className="h-12 w-12 text-accent mb-4" />
              <h3 className="text-4xl font-bold text-primary mb-2">4.8★</h3>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2025 BookVerse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
