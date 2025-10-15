import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockBooks } from "@/lib/mockData";
import { Star, ShoppingCart, Heart, Share2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cart, setCart] = useState<any[]>([]);
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);

  const book = mockBooks.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar cartItemCount={cart.length} />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Book not found</h1>
          <Button onClick={() => navigate("/catalog")}>Back to Catalog</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    setCart([...cart, book]);
    toast.success(`${book.title} added to cart!`);
  };

  const handleSubmitReview = () => {
    if (rating === 0 || !review.trim()) {
      toast.error("Please provide both rating and review");
      return;
    }
    toast.success("Review submitted successfully!");
    setReview("");
    setRating(0);
  };

  const mockReviews = [
    {
      id: 1,
      author: "Sarah Johnson",
      rating: 5,
      date: "2 weeks ago",
      text: "Absolutely loved this book! Couldn't put it down. The author's writing style is captivating.",
    },
    {
      id: 2,
      author: "Michael Chen",
      rating: 4,
      date: "1 month ago",
      text: "Great read overall. Some parts were a bit slow, but the ending made up for it.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartItemCount={cart.length} />

      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/catalog")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Catalog
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Book Image */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <img
                src={book.image}
                alt={book.title}
                className="w-full rounded-lg shadow-[var(--shadow-card)]"
              />
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="icon" className="flex-1">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="flex-1">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="lg:col-span-2">
            <Badge variant="secondary" className="mb-2">
              {book.genre}
            </Badge>
            <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
            <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${
                      star <= Math.round(book.rating)
                        ? "fill-accent text-accent"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-medium">{book.rating}</span>
              <span className="text-muted-foreground">({book.reviews} reviews)</span>
            </div>

            <div className="text-3xl font-bold text-primary mb-6">
              ${book.price.toFixed(2)}
            </div>

            <div className="flex gap-4 mb-8">
              <Button size="lg" onClick={handleAddToCart} className="flex-1">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="premium" onClick={handleAddToCart}>
                Buy Now
              </Button>
            </div>

            <Separator className="my-8" />

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About this book</h2>
              <p className="text-muted-foreground leading-relaxed">
                {book.description}
              </p>
            </div>

            <Separator className="my-8" />

            {/* Reviews Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
              
              {/* Write Review */}
              <Card className="mb-6">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4">Write a Review</h3>
                  <div className="mb-4">
                    <label className="text-sm font-medium mb-2 block">Your Rating</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-6 w-6 cursor-pointer transition-colors ${
                            star <= rating
                              ? "fill-accent text-accent"
                              : "text-muted hover:text-accent/50"
                          }`}
                          onClick={() => setRating(star)}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="text-sm font-medium mb-2 block">Your Review</label>
                    <Textarea
                      placeholder="Share your thoughts about this book..."
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleSubmitReview}>Submit Review</Button>
                </CardContent>
              </Card>

              {/* Existing Reviews */}
              <div className="space-y-4">
                {mockReviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{review.author}</p>
                          <p className="text-sm text-muted-foreground">{review.date}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating
                                  ? "fill-accent text-accent"
                                  : "text-muted"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
