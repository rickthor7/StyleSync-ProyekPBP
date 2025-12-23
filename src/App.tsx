import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import PageLoader from "@/components/PageLoader";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import UserDashboard from "./pages/dashboard/UserDashboard";
import TailorDashboard from "./pages/dashboard/TailorDashboard";
import SellerDashboard from "./pages/dashboard/SellerDashboard";
import BodyMeasurementScan from "./pages/dashboard/BodyMeasurementScan";
import StyleBrowser from "./pages/dashboard/StyleBrowser";
import AllDesigns from "./pages/dashboard/AllDesigns";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return <PageLoader />;
  }

  return <>{children}</>;
};

const AppRoutes = () => (
  <PageTransition>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/forgot-password" element={<ForgotPassword />} />
      <Route path="/auth/reset-password" element={<ResetPassword />} />
      <Route path="/dashboard/user" element={<UserDashboard />} />
      <Route path="/dashboard/tailor" element={<TailorDashboard />} />
      <Route path="/dashboard/seller" element={<SellerDashboard />} />
      <Route path="/dashboard/body-scan" element={<BodyMeasurementScan />} />
      <Route path="/dashboard/styles" element={<StyleBrowser />} />
      <Route path="/dashboard/all-designs" element={<AllDesigns />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </PageTransition>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
