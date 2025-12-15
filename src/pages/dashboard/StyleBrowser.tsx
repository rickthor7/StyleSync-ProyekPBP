import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Heart, Sparkles } from "lucide-react";
import avatarImage from "@/assets/avatar-design.jpg";

const styleDesigns: Record<string, { id: number; name: string; description: string; price: string }[]> = {
  Dress: [
    { id: 1, name: "Elegant Evening Gown", description: "Floor-length formal dress", price: "Rp 2,500,000" },
    { id: 2, name: "Summer Maxi Dress", description: "Light and flowy summer wear", price: "Rp 850,000" },
  ],
  Formal: [
    { id: 3, name: "Tailored Blazer", description: "Smart casual blazer", price: "Rp 1,800,000" },
    { id: 4, name: "Formal Trousers", description: "Perfectly fitted formal pants", price: "Rp 950,000" },
  ],
  Casual: [
    { id: 5, name: "Linen Blend Top", description: "Breathable casual top", price: "Rp 400,000" },
    { id: 6, name: "Weekend Shorts", description: "Comfortable weekend wear", price: "Rp 300,000" },
    { id: 7, name: "Casual Chinos", description: "Versatile casual pants", price: "Rp 550,000" },
  ],
  Streetwear: [
    { id: 8, name: "Oversized Hoodie", description: "Urban style hoodie", price: "Rp 650,000" },
    { id: 9, name: "Jogger Pants", description: "Classic jogger pants", price: "Rp 500,000" },
  ],
  Summer: [
    { id: 10, name: "Summer T-Shirt", description: "Perfect beach wear", price: "Rp 580,000" },
  ],
  Winter: [
    { id: 11, name: "Laether Jacket", description: "Leather jacket covered with wool", price: "Rp 1,500,000" },
  ],
  Evening: [
    { id: 12, name: "Vest", description: "Luxurious evening wear", price: "Rp 600,000" },
    { id: 13, name: "Dress Shirt", description: "Crisp cotton dress shirt", price: "Rp 450,000" },
  ],
  Sporty: [
    { id: 14, name: "Running Top", description: "Breathable running shirt", price: "Rp 320,000" },
  ],
};

const StyleBrowser = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const style = searchParams.get("style") || "Dress";
  const [favorites, setFavorites] = useState<number[]>([]);

  const designs = styleDesigns[style] || styleDesigns.Dress;

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center h-16 gap-4">
            <Button variant="ghost" onClick={() => navigate("/dashboard/user")}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-xl font-bold font-serif text-foreground">{style} Collection</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {designs.map((design) => (
            <div key={design.id} className="bg-card rounded-xl border border-border overflow-hidden group">
              <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground">{design.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{design.description}</p>
                <p className="text-primary font-bold mt-2">{design.price}</p>
                <Button
                  className="w-full mt-3"
                  size="sm"
                  variant={favorites.includes(design.id) ? "default" : "outline"}
                  onClick={() => toggleFavorite(design.id)}
                >
                  <Heart className={`w-4 h-4 mr-2 ${favorites.includes(design.id) ? "fill-current" : ""}`} />
                  {favorites.includes(design.id) ? "Favorited" : "Add to Favorite"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StyleBrowser;
