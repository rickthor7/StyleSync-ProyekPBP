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
          user_type: userType, // ✅ Pastikan ini ada
        },
      },
    });

    if (error) {
      // ... error handling ...
    }

    // ✅ Buat profile record setelah user terdaftar
    if (authData.user) {
      try {
        const { error: profileError } = await supabase
          .from("profiles")
          .upsert({
            user_id: authData.user.id,
            full_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            user_type: userType, // ✅ Simpan juga di profiles
            specialty: userType === "tailor" || userType === "seller" ? formData.specialty : null,
            experience: userType === "tailor" ? formData.experience : null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });

        if (profileError) {
          console.error("Error creating profile:", profileError);
        }
      } catch (profileErr) {
        console.error("Profile creation error:", profileErr);
      }
    }

    // ✅ Navigasi ke dashboard sesuai role
    toast({
      title: "Pendaftaran Berhasil!",
      description: `Selamat datang di StyleSync sebagai ${userTypes.find(t => t.type === userType)?.label}!`,
    });

    navigate(`/dashboard/${userType}`);
    
  } catch (error) {
    // ... error handling ...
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
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-md space-y-6">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Beranda
          </Link>

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Scissors className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">StyleSync</span>
          </div>

          <h1 className="text-3xl font-bold text-foreground">Buat Akun</h1>
          <p className="text-muted-foreground">Bergabung dengan platform kami dan mulai perjalanan Anda</p>

          {/* User Type Selection */}
          <div className="grid grid-cols-3 gap-3">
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
                <p className={`text-sm font-medium ${userType === type.type ? "text-primary" : "text-foreground"}`}>{type.label}</p>
              </button>
            ))}
          </div>

          {/* Google Sign Up Button */}
          <Button
            onClick={handleGoogleSignUp}
            disabled={loading}
            variant="outline"
            className="w-full py-3 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Lanjutkan dengan Google</span>
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-background text-muted-foreground">Atau lanjutkan dengan</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nama Lengkap</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Masukkan nama lengkap Anda"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Masukkan email Anda"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nomor Telepon</label>
              <input
                type="tel"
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
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all pr-12"
                  placeholder="Buat kata sandi (min. 6 karakter)"
                  required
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
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Konfirmasi kata sandi Anda"
                required
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full py-3">
              {loading ? "Membuat Akun..." : "Buat Akun"}
            </Button>
          </form>

          <p className="text-center text-muted-foreground">
            Sudah punya akun?{" "}
            <Link to="/auth/login" className="text-primary hover:underline">
              Masuk
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary/20 to-primary/5 items-center justify-center p-12">
        <div className="text-center space-y-6">
          <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
            {userType === "user" && <User className="w-16 h-16 text-primary" />}
            {userType === "tailor" && <Scissors className="w-16 h-16 text-primary" />}
            {userType === "seller" && <Store className="w-16 h-16 text-primary" />}
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            {userType === "user" && "Temukan Pas Sempurna Anda"}
            {userType === "tailor" && "Pamerkan Keahlian Anda"}
            {userType === "seller" && "Kembangkan Bisnis Anda"}
          </h2>
          <p className="text-muted-foreground max-w-md">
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
