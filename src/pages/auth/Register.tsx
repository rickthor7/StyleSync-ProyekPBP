import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Scissors, User, Store, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type UserType = "user" | "tailor" | "seller";

const Register = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const initialType = (searchParams.get("type") as UserType) || "user";
  const [userType, setUserType] = useState<UserType>(initialType);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    experience: "",
    specialty: "",
  });

  const userTypes = [
    { type: "user" as UserType, label: "Pelanggan", icon: User, description: "Pesan pakaian kustom" },
    { type: "tailor" as UserType, label: "Penjahit", icon: Scissors, description: "Tawarkan layanan jahit" },
    { type: "seller" as UserType, label: "Penjual Kain", icon: Store, description: "Jual kain" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Kesalahan",
        description: "Kata sandi tidak cocok",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data: authData, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard/${userType}`,
          data: {
            full_name: formData.name,
            phone: formData.phone,
            user_type: userType,
            specialty: formData.specialty,
            experience: formData.experience,
          },
        },
      });

      if (error) {
        toast({
          title: "Gagal",
          description: error.message,
          variant: "destructive",
        });
        return;
      }

      // Jika seller, buat seller profile
      if (userType === "seller" && authData.user) {
        const { error: sellerError } = await supabase
          .from("sellers")
          .insert({
            user_id: authData.user.id,
            store_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            experience_years: formData.experience ? parseInt(formData.experience) : 0,
          });

        if (sellerError) {
          console.error("Error creating seller profile:", sellerError);
        }
      }

      toast({
        title: "Pendaftaran Berhasil!",
        description: `Selamat datang di StyleSync sebagai ${userType}!`,
      });

      if (userType === "user") {
        navigate("/dashboard/user");
      } else if (userType === "tailor") {
        navigate("/dashboard/tailor");
      } else {
        navigate("/dashboard/seller");
      }
    } catch (error) {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan yang tidak terduga",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard/user`,
        },
      });

      if (error) {
        toast({
          title: "Gagal",
          description: error.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan yang tidak terduga",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 py-12 lg:px-16">
        <div className="max-w-md mx-auto w-full">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>

          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Scissors className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-serif text-foreground">StyleSync</span>
          </div>

          <h1 className="text-3xl font-bold font-serif text-foreground mb-2">Buat Akun</h1>
          <p className="text-muted-foreground mb-8">Bergabung dengan platform kami dan mulai perjalanan Anda</p>

 



          {/* User Type Selection */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {userTypes.map((type) => (
              <button
                key={type.type}
                type="button"
                onClick={() => setUserType(type.type)}
                className={`p-4 rounded-xl border text-center transition-all duration-300 ${
                  userType === type.type
                    ? "border-primary bg-accent"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <type.icon className={`w-6 h-6 mx-auto mb-2 ${userType === type.type ? "text-primary" : "text-muted-foreground"}`} />
                <p className="text-sm font-medium text-foreground">{type.label}</p>
              </button>
            ))}
          </div>

         {/* Google Sign Up Button */}
          <Button 
            type="button" 
            variant="outline" 
            className="w-full mb-4 flex items-center gap-3"
            onClick={handleGoogleSignUp}
            disabled={loading}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Lanjutkan dengan Google
          </Button>

          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Atau lanjutkan dengan</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nama Lengkap</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Masukkan nama lengkap Anda"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Masukkan email Anda"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nomor Telepon</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="+62 XXX XXXX XXXX"
              />
            </div>

            {(userType === "tailor" || userType === "seller") && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {userType === "tailor" ? "Spesialisasi" : "Nama Toko"}
                </label>
                <input
                  type="text"
                  required
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  placeholder={userType === "tailor" ? "contoh: Gaun Pernikahan, Setelan" : "Nama toko Anda"}
                />
              </div>
            )}

            {userType === "tailor" && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Tahun Pengalaman</label>
                <input
                  type="number"
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  placeholder="contoh: 5"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Kata Sandi</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all pr-12"
                  placeholder="Buat kata sandi"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Konfirmasi Kata Sandi</label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Konfirmasi kata sandi Anda"
              />
            </div>

            <Button type="submit" variant="hero" className="w-full" disabled={loading}>
              {loading ? "Membuat Akun..." : "Buat Akun"}
            </Button>
          </form>

          <p className="text-center text-muted-foreground mt-6">
            Sudah punya akun?{" "}
            <Link to="/auth/login" className="text-primary hover:underline font-medium">
              Masuk
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Decorative */}
      <div className="hidden lg:flex flex-1 bg-primary items-center justify-center p-12">
        <div className="max-w-md text-center text-primary-foreground">
          <div className="w-24 h-24 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-8">
            {userType === "user" && <User className="w-12 h-12" />}
            {userType === "tailor" && <Scissors className="w-12 h-12" />}
            {userType === "seller" && <Store className="w-12 h-12" />}
          </div>
          <h2 className="text-3xl font-bold font-serif mb-4">
            {userType === "user" && "Temukan Pas Sempurna Anda"}
            {userType === "tailor" && "Pamerkan Keahlian Anda"}
            {userType === "seller" && "Kembangkan Bisnis Anda"}
          </h2>
          <p className="text-primary-foreground/80">
            {userType === "user" && "Buat avatar Anda, desain pakaian kustom, dan terhubung dengan penjahit terampil untuk pas sempurna setiap saat."}
            {userType === "tailor" && "Bergabunglah dengan platform kami untuk menjangkau lebih banyak pelanggan, mengelola pesanan secara efisien, dan mengembangkan bisnis jahit Anda."}
            {userType === "seller" && "Daftarkan kain Anda, kelola inventori, dan terhubung dengan ribuan pelanggan yang mencari tekstil premium."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
