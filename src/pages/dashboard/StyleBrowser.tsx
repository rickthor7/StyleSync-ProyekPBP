import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Heart, Sparkles } from "lucide-react";
import d1 from "@/assets/design/d1.png";
import d2 from "@/assets/design/d2.png";
import d3 from "@/assets/design/d3.png";
import d4 from "@/assets/design/d4.png";
import d5 from "@/assets/design/d5.png";
import d6 from "@/assets/design/d6.png";
import d7 from "@/assets/design/d7.png";
import d8 from "@/assets/design/d8.png";
import d9 from "@/assets/design/d9.png";
import d10 from "@/assets/design/d10.png";
import d11 from "@/assets/design/d11.png";
import d12 from "@/assets/design/d12.png";
import d13 from "@/assets/design/d13.png";
import d14 from "@/assets/design/d14.png";
import d15 from "@/assets/design/d15.png";
import d16 from "@/assets/design/d16.png";
import d17 from "@/assets/design/d17.png";
import d18 from "@/assets/design/d18.png";
import d19 from "@/assets/design/d19.png";
import d20 from "@/assets/design/d20.png";
import d21 from "@/assets/design/d21.png";
import d22 from "@/assets/design/d22.png";
import d23 from "@/assets/design/d23.png";
import d24 from "@/assets/design/d24.png";
import d25 from "@/assets/design/d25.png";
import d26 from "@/assets/design/d26.png";

const styleDesigns: Record<string, { id: number; name: string; description: string; price: string; image: string }[]> = {
  Dress: [
    { id: 1, name: "Elegant Evening Gown", description: "Floor-length formal dress", price: "Rp 2,500,000", image: d12 },
    { id: 2, name: "Summer Midi Dress", description: "Light and flowy summer wear", price: "Rp 850,000", image: d7 },
    { id: 3, name: "Coquette Corset Mini Dress", description: "Casual dress", price: "Rp 750,000", image: d20 },
    { id: 4, name: "Glamour Sequin Red Carpet Gown", description: "Red Carpet Gown", price: "Rp 7,950,000", image: d21 },
    { id: 5, name: "Glam Fringe Halter Cocktail Dress", description: "Glamor Cocktail Dress", price: "Rp 3,800,000", image: d22 },
  ],
  Formal: [
    { id: 6, name: "Tailored Blazer", description: "Smart casual blazer", price: "Rp 1,800,000", image: d11 },
    { id: 7, name: "Formal Trousers", description: "Perfectly fitted formal pants", price: "Rp 950,000", image: d10 },
    { id: 8, name: "Baroque Brocade Blazer", description: "Elegant brocade blazer", price: "Rp 2,500,000", image: d23 },
  ],
  Casual: [
    { id: 9, name: "Linen Blend Top", description: "Breathable casual top", price: "Rp 800,000", image: d8 },
    { id: 10, name: "Weekend Shorts", description: "Comfortable weekend wear", price: "Rp 300,000", image: d5 },
    { id: 11, name: "Milkmaid Puff Sleeve Crop Top", description: "Trendy crop top", price: "Rp 750,000", image: d18 },
    { id: 12, name: "High-Low Lace-Up Skirt", description: "Stylish lace-up skirt", price: "Rp 800,000", image: d19 },
  ],
  Streetwear: [
    { id: 13, name: "Oversized Hoodie", description: "Urban style hoodie", price: "Rp 650,000", image: d3 },
    { id: 14, name: "Cargo Pants", description: "Classic cargo pants", price: "Rp 750,000", image: d4 },
    { id: 15, name: "Pleated Denim Skirt", description: "Trendy denim skirt", price: "Rp 850,000", image: d25 },
    { id: 16, name: "Color-Block Hoodie", description: "Vibrant color-block hoodie", price: "Rp 1.250,000", image: d26 },
  ],
  Summer: [
    { id: 16, name: "Summer T-Shirt", description: "Perfect beach wear", price: "Rp 580,000", image: d1 },
    { id: 17, name: "Soft Linen Pants", description: "Lightweight linen pants", price: "Rp 1,500,000", image: d14 },
    { id: 18, name: "Clean Cut Shorts", description: "Crisp and clean shorts", price: "Rp 420,000", image: d5 },
  ],
  Winter: [
    { id: 19, name: "Leather Jacket", description: "Leather jacket covered with wool", price: "Rp 1,500,000", image: d2 },
    { id: 20, name: "Cashmere Sweater", description: "Warm and cozy sweater", price: "Rp 1.720,000", image: d17 },
  ],
  Evening: [
    { id: 21, name: "Dress Shirt", description: "Crisp cotton dress shirt", price: "Rp 750,000", image: d9 },
    { id: 22, name: "Printed Blouse", description: "Stylish printed blouse", price: "Rp 750,000", image: d16 },
  ],
  Sporty: [
    { id: 23, name: "Set Pakaian Olahraga", description: "Breathable tennis dress", price: "Rp 750,000", image: d6 },
    { id: 24, name: "Graphic Sports Shirt", description: "Athletic graphic tee", price: "Rp 580,000", image: d13 },
    { id: 25, name: "Motorsport Polo Shirt", description: "Sporty polo shirt", price: "Rp 850,000", image: d24 },
    { id: 26, name: "Athletic Fit Jacket", description: "Lightweight athletic jacket", price: "Rp 650,000", image: d15 },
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
              <div className="aspect-square overflow-hidden">
                <img
                  src={design.image}
                  alt={design.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute top-3 right-3 w-8 h-8 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => toggleFavorite(design.id)}
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(design.id) ? "fill-current" : ""}`} />
                </button>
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
