import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Scissors, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      if (error.message.includes("Invalid login credentials")) {
        toast({
          title: "Login Gagal",
          description: "Email atau password salah. Silakan coba lagi.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Gagal",
          description: error.message,
          variant: "destructive",
        });
      }
      return;
    }

    // ✅ Get user metadata langsung dari auth user (user_type disimpan di sini)
    const userType = data.user?.user_metadata?.user_type || "user";
    
    toast({
      title: "Login Berhasil!",
      description: `Selamat datang kembali ke StyleSync!`,
    });
    
    // ✅ Navigasi ke dashboard sesuai user_type dari metadata
    navigate(`/dashboard/${userType}`);
    
  } catch (error) {
    console.error("Login error:", error);
    toast({
      title: "Gagal",
      description: "Terjadi kesalahan yang tidak terduga",
      variant: "destructive",
    });
  } finally {
    setLoading(false);
  }
  };

  const handleGoogleLogin = async () => {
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
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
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

          <h1 className="text-3xl font-bold text-foreground">Selamat Datang Kembali</h1>
          <p className="text-muted-foreground">Masuk untuk melanjutkan ke dasbor Anda</p>

          {/* Google Login Button */}
          <Button
            onClick={handleGoogleLogin}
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
            <span>Continue with Google</span>
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-background text-muted-foreground">Atau lanjutkan dengan</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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
              <label className="block text-sm font-medium text-foreground mb-2">Kata Sandi</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all pr-12"
                  placeholder="Masukkan kata sandi Anda"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
                <span className="ml-2 text-sm text-muted-foreground">Ingat saya</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                Lupa kata sandi?
              </Link>
            </div>

            <Button type="submit" disabled={loading} className="w-full py-3">
              {loading ? "Sedang masuk..." : "Masuk"}
            </Button>
          </form>

          <p className="text-center text-muted-foreground">
            Belum punya akun?{" "}
            <Link to="/auth/register" className="text-primary hover:underline">
              Buat Akun
            </Link>
          </p>

          {/* Demo Links */}
          <div className="mt-8 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Akses Dashboard:</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/dashboard/user" className="text-xs text-primary hover:underline">
                Dashboard Pengguna
              </Link>
              <Link to="/dashboard/tailor" className="text-xs text-primary hover:underline">
                Dashboard Penjahit
              </Link>
              <Link to="/dashboard/seller" className="text-xs text-primary hover:underline">
                Dashboard Penjual
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary/20 to-primary/5 items-center justify-center p-12">
        <div className="text-center space-y-6">
          <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
            <Scissors className="w-16 h-16 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Lemari Pakaian Kustom Anda Menunggu</h2>
          <p className="text-muted-foreground max-w-md">
            Akses proyek Anda, lacak pesanan, dan terhubung dengan penjahit semua di satu tempat.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
