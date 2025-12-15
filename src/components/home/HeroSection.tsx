import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-tailoring.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Elegant tailoring craftsmanship"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full text-sm font-medium text-accent-foreground">
            <Sparkles className="w-4 h-4" />
            <span>Penjahitan Kustom Premium</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight text-foreground">
            Penampilan Sempura,{" "}
            <span className="text-primary">Dibuat Khusus</span> Untuk Anda
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg">
            Terhubung dengan penjahit berbakat, pilih kain premium, dan ciptakan pakaian kustom
            yang sesuai dengan gaya unik dan tubuh Anda dengan sempurna.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="/auth/register">
              <Button variant="hero" size="xl">
                Mulai Sekarang
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="heroOutline" size="xl">
                Pelajari Lebih Lanjut
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-8">
            <div>
              <p className="text-3xl font-bold text-primary">5.000+</p>
              <p className="text-sm text-muted-foreground">Pelanggan Puas</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Penjahit Ahli</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">1.000+</p>
              <p className="text-sm text-muted-foreground">Pilihan Kain</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
