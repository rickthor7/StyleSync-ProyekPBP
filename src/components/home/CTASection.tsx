import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Scissors, ShoppingBag, Store } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary-foreground mb-4">
            Siap untuk Memulai?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Bergabunglah dengan platform kami dan rasakan masa depan penjahitan kustom. Pilih peran Anda dan mulai perjalanan hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* User */}
          <Link
            to="/auth/register?type=user"
            className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-xl border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300 text-center group"
          >
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">
              Sebagai Pelanggan
            </h3>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Buat avatar Anda, desain pakaian kustom, dan terhubung dengan penjahit berbakat.
            </p>
            <span className="inline-flex items-center gap-2 text-primary-foreground font-medium">
              Mulai Sekarang <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {/* Tailor */}
          <Link
            to="/auth/register?type=tailor"
            className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-xl border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300 text-center group"
          >
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Scissors className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">
              Sebagai Penjahit
            </h3>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Pamerkan keterampilan Anda, kelola pesanan, dan kembangkan bisnis penjahitan Anda.
            </p>
            <span className="inline-flex items-center gap-2 text-primary-foreground font-medium">
              Bergabung Sekarang <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {/* Seller */}
          <Link
            to="/auth/register?type=seller"
            className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-xl border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300 text-center group"
          >
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Store className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">
              Sebagai Penjual
            </h3>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Jual kain premium, kelola inventaris, dan jangkau lebih banyak pelanggan.
            </p>
            <span className="inline-flex items-center gap-2 text-primary-foreground font-medium">
              Mulai Berjualan <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
