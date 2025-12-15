import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Award, Users, Target, Heart, TrendingUp, Star } from "lucide-react";
import tailorImage from "@/assets/tailor-profile.jpg";

const team = [
  { name: "Zakia Minhatul Maula", role: "Pendiri & CEO", avatar: "A" },
  { name: "Sari Dewi", role: "Kepala Operasional", avatar: "S" },
  { name: "Budi Santoso", role: "Perancang Utama", avatar: "B" },
  { name: "Maya Putri", role: "Kesuksesan Pelanggan", avatar: "M" },
];

const stats = [
  { value: "5.000+", label: "Pelanggan Puas", icon: Users },
  { value: "500+", label: "Penjahit Ahli", icon: Award },
  { value: "10.000+", label: "Pesanan Selesai", icon: TrendingUp },
  { value: "4,9/5", label: "Rating Rata-rata", icon: Star },
];

const strengths = [
  {
    icon: Target,
    title: "Pas Presisi",
    description: "Sistem pengukuran bertenaga AI kami memastikan setiap pakaian pas sempurna.",
  },
  {
    icon: Heart,
    title: "Kerajinan Berkualitas",
    description: "Hanya bahan terbaik dan penjahit paling terampil yang bekerja pada pesanan Anda.",
  },
  {
    icon: Award,
    title: "Platform Terpercaya",
    description: "Penjahit terverifikasi dan penjual dengan ulasan transparan dan peringkat.",
  },
  {
    icon: TrendingUp,
    title: "Komunitas Berkembang",
    description: "Bergabunglah dengan ribuan pelanggan puas dan pengrajin terampil.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-accent">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold font-serif text-foreground mb-6">
                Tentang StyleSync
              </h1>
              <p className="text-lg text-muted-foreground">
                Kami merevolusi penjahitan kustom dengan menghubungkan pelanggan dengan penjahit terampil 
                dan penjual kain premium melalui teknologi inovatif dan hasrat untuk pas sempurna.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold font-serif text-foreground">Perjalanan Kami</h2>
                <p className="text-muted-foreground">
                  StyleSync lahir dari ide sederhana: semua orang berhak memakai pakaian yang pas sempurna. 
                  Kami melihat celah antara pakaian massal dan pengalaman penjahitan tradisional, 
                  dan kami berusaha menjembataninya dengan teknologi.
                </p>
                <p className="text-muted-foreground">
                  Didirikan pada 2023, kami telah berkembang dari startup kecil menjadi platform berkembang yang menghubungkan 
                  ribuan pelanggan dengan penjahit berbakat di seluruh Indonesia. Sistem avatar inovatif dan alat pengukuran cerdas kami 
                  telah merevolusi cara orang memesan pakaian kustom.
                </p>
                <p className="text-muted-foreground">
                  Hari ini, kami bangga mendukung ratusan penjahit terampil dan penjual kain, 
                  membantu mereka mengembangkan bisnis sambil memberikan pelanggan pengalaman 
                  pakaian kustom yang tak tertandingi.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={tailorImage}
                    alt="Our journey"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <p className="text-3xl font-bold text-primary-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strengths Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-serif text-foreground mb-4">Kelebihan Kami</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Apa yang membedakan kami dan membuat kami menjadi pilihan utama untuk penjahitan kustom.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {strengths.map((strength, index) => (
                <div
                  key={index}
                  className="bg-background p-6 rounded-xl border border-border hover:shadow-lg transition-all duration-300 text-center"
                >
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <strength.icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{strength.title}</h3>
                  <p className="text-sm text-muted-foreground">{strength.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-serif text-foreground mb-4">Temui Tim Kami</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Orang-orang passionate di balik StyleSync, berdedikasi untuk memberikan Anda pengalaman penjahitan kustom terbaik.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary-foreground">
                    {member.avatar}
                  </div>
                  <h4 className="font-semibold text-foreground">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
