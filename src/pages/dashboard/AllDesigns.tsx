import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Heart, Search } from "lucide-react";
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

const allDesigns = [
  { id: 1, name: "Summer T-Shirt", style: "Summer", mood: "Santai", price: "Rp 580,000", image: d1 },
  { id: 2, name: "Laether Jacket", style: "Winter", mood: "Keren", price: "Rp 1,500,000", image: d2 },
  { id: 3, name: "Oversized Hoodie", style: "Streetwear", mood: "Keren", price: "Rp 650,000", image: d3 },
  { id: 4, name: "Cargo Pants", style: "Streetwear", mood: "Keren", price: "Rp 750,000", image: d4 },
  { id: 5, name: "Clean Cut Shorts", style: "Summer", mood: "Santai", price: "Rp 420,000", image: d5 },
  { id: 6, name: "Tennis Dress", style: "Sporty", mood: "Energik", price: "Rp 750,000", image: d6 },
  { id: 7, name: "Linen Blend Top", style: "Casual", mood: "Santai", price: "Rp 800,000", image: d8 },
  { id: 8, name: "Dress Shirt", style: "Evening", mood: "Glamor", price: "Rp 750,000", image: d9 },
  { id: 9, name: "Formal Trousers", style: "Formal", mood: "Santai", price: "Rp 950,000", image: d10 },
  { id: 10, name: "Tailored Blazer", style: "Formal", mood: "Energik", price: "Rp 1,800,000", image: d11 },
  { id: 11, name: "Elegant Evening Gown", style: "Dress", mood: "Glamor", price: "Rp 2,500,000", image: d12 },
  { id: 12, name: "Floral Midi Dress", style: "Dress", mood: "Santai", price: "Rp 850,000", image: d7 },
  { id: 13, name: "Graphic Sports Shirt", style: "Sporty", mood: "Energik", price: "Rp 580,000", image: d13 },
  { id: 14, name: "Soft Linen Pants", style: "Summer", mood: "Santai", price: "Rp 1,500,000", image: d14 },
  { id: 15, name: "Athletic Fit Jacket", style: "Sporty", mood: "Keren", price: "Rp 650,000", image: d15 },
  { id: 16, name: "Printed Blouse", style: "Evening", mood: "Keren", price: "Rp 750,000", image: d16 },
  { id: 17, name: "Cashmere Sweater", style: "Winter", mood: "Santai", price: "Rp 1.720,000", image: d17 },
  { id: 18, name: "Milkmaid Puff Sleeve Crop Top", style: "Casual", mood: "Santai", price: "Rp 750,000", image: d18 },
  { id: 19, name: "High-Low Lace-Up Skirt", style: "Casual", mood: "Santai", price: "Rp 800,000", image: d19 },
  { id: 20, name: "Coquette Corset Mini Dress", style: "Dress", mood: "Glamor", price: "Rp 750,000", image: d20 },
  { id: 21, name: "Glamour Sequin Red Carpet Gown", style: "Dress", mood: "Glamor", price: "Rp 7,950,000", image: d21 },
  { id: 22, name: "Glam Fringe Halter Cocktail Dress", style: "Dress", mood: "Glamor", price: "Rp 3,800,000", image: d22 },
  { id: 23, name: "Baroque Brocade Blazer", style: "Formal", mood: "Glamor", price: "Rp 2,500,000", image: d23 },
  { id: 24, name: "Motorsport Polo Shirt", style: "Sporty", mood: "Energik", price: "Rp 850,000", image: d24 },
  { id: 26, name: "Pleated Denim Skirt", style: "Streetwear", mood: "Energik", price: "Rp 850,000", image: d25 },
  { id: 26, name: "Color-Block Hoodie", style: "Streetwear", mood: "Energik", price: "Rp 1.250,000", image: d26 },
];
//

const AllDesigns = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<number[]>([]);
  const [search, setSearch] = useState("");

  const filteredDesigns = allDesigns.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.style.toLowerCase().includes(search.toLowerCase())
  );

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
              Kembali
            </Button>
            <h1 className="text-xl font-bold font-serif text-foreground">Semua Rekomendasi Desain</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search designs..."
            className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredDesigns.map((design) => (
            <div key={design.id} className="bg-card rounded-xl border border-border overflow-hidden group">
              <div className="aspect-square overflow-hidden">
                <img
                  src={design.image}
                  alt={design.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  className="absolute top-3 right-3 w-8 h-8 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => toggleFavorite(design.id)}
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(design.id) ? "fill-current" : ""}`} />
                </button>
              </div>
              <div className="p-4">
                <div className="flex gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">{design.style}</span>
                  <span className="text-xs px-2 py-0.5 bg-secondary/10 text-secondary-foreground rounded-full">{design.mood}</span>
                </div>
                <h3 className="font-semibold text-foreground text-sm">{design.name}</h3>
                <p className="text-primary font-bold mt-2 text-sm">{design.price}</p>
                <Button
                  className="w-full mt-3"
                  size="sm"
                  variant={favorites.includes(design.id) ? "default" : "outline"}
                  onClick={() => toggleFavorite(design.id)}
                >
                  <Heart className={`w-4 h-4 mr-2 ${favorites.includes(design.id) ? "fill-current" : ""}`} />
                  {favorites.includes(design.id) ? "Favorited" : "Favorite"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AllDesigns;
