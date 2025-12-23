import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  User, Package, DollarSign, MessageCircle, LogOut,
  ChevronLeft,
  Menu, X, Scissors, Clock, CheckCircle, Truck,
  AlertCircle, RefreshCcw, Activity, Bell, Volume2
} from "lucide-react";
import OrderViewDialog from "@/components/OrderViewDialog";
import EditProfileDialog from "@/components/EditProfileDialog";
import { useToast } from "@/hooks/use-toast";
import { useSensorData } from "@/hooks/useSensorData";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

type Tab = "sensor" | "orders" | "finance" | "chat" | "profile";
type OrderFilter = "all" | "received" | "pending" | "shipped" | "completed" | "returns";

const financeData = [
  {
    id: "ORD-2025-001",
    customer: "Jokowi Wiwokdetok",
    service: "Jahit Jas",
    date: "2025-12-05",
    month: "Desember",
    year: "2025",
    total: 3500000,
    status: "completed",
  },
  {
    id: "ORD-2025-002",
    customer: "Rina Safitri",
    service: "Kebaya",
    date: "2025-12-10",
    month: "Desember",
    year: "2025",
    total: 4200000,
    status: "completed",
  },
  {
    id: "ORD-2024-031",
    customer: "Dewi Lestari",
    service: "Gaun Pesta",
    date: "2024-11-18",
    month: "November",
    year: "2024",
    total: 2800000,
    status: "completed",
  },
]


const chatMessagesData: Record<number, { id: number; sender: string; message: string; time: string }[]> = {
  1: [
    { id: 1, sender: "customer", message: "Selamat pagi! Saya ingin tanya tentang pesanan saya.", time: "10:30" },
    { id: 2, sender: "tailor", message: "Pagi! Tentu, ada yang bisa saya bantu?", time: "10:32" },
    { id: 3, sender: "customer", message: "Kapan gaun saya akan selesai?", time: "10:33" },
  ],
  2: [
    { id: 1, sender: "customer", message: "Halo, saya baru saja memesan jas bisnis.", time: "09:00" },
    { id: 2, sender: "tailor", message: "Halo! Ya, saya sudah menerimanya. Apakah Anda ingin membahas detailnya?", time: "09:15" },
    { id: 3, sender: "customer", message: "Terima kasih atas informasinya!", time: "09:20" },
  ],
  3: [
    { id: 1, sender: "customer", message: "Apakah gaun pengantin saya sudah dikirim?", time: "14:00" },
    { id: 2, sender: "tailor", message: "Sudah! Dikirim kemarin. Nomor resi sudah dikirim via email.", time: "14:30" },
    { id: 3, sender: "customer", message: "Sempurna, saya akan menunggu pengirimannya", time: "15:00" },
  ],
};

//komponen utama
const TailorDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { distance: sensorDistance, status: sensorStatus, history: sensorHistory, loading: sensorLoading, error: sensorError } = useSensorData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("sensor");
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("all");
  const [financeYear, setFinanceYear] = useState("2025");
  const [financeMonth, setFinanceMonth] = useState("Desember");
  // ====== FINANCE COMPUTED DATA (WAJIB DI DALAM COMPONENT) ======
const filteredFinance = financeData.filter(
  (item) =>
    item.year === financeYear &&
    item.month === financeMonth
);

const totalRevenue = filteredFinance.reduce(
  (sum, item) => sum + item.total,
  0
);

const totalOrders = filteredFinance.length;

const averageOrder =
  totalOrders > 0 ? totalRevenue / totalOrders : 0;

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

  const [selectedChat, setSelectedChat] = useState<typeof chats[0] | null>(null);
  const [chatMessage, setChatMessage] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const menuItems = [
    { icon: Activity, label: "Monitor Sensor", tab: "sensor" as Tab },
    { icon: Package, label: "Pesanan", tab: "orders" as Tab },
    { icon: DollarSign, label: "Keuangan Saya", tab: "finance" as Tab },
    { icon: MessageCircle, label: "Obrolan", tab: "chat" as Tab },
    { icon: User, label: "Profil", tab: "profile" as Tab },
  ];

  const orderFilters = [
    { key: "all" as OrderFilter, label: "Semua" },
    { key: "received" as OrderFilter, label: "Diterima" },
    { key: "pending" as OrderFilter, label: "Perlu Dikirim" },
    { key: "shipped" as OrderFilter, label: "Dikirim" },
    { key: "completed" as OrderFilter, label: "Selesai" },
    { key: "returns" as OrderFilter, label: "Pengembalian" },
  ];

  const orders = [
    { id: "ORD-001", customer: "Maya Putri", item: "Gaun Malam", status: "received", price: "Rp 2.500.000", date: "6 Des 2025" },
    { id: "ORD-002", customer: "Reza Pratama", item: "Jas Bisnis", status: "pending", price: "Rp 3.200.000", date: "5 Des 2025" },
    { id: "ORD-003", customer: "Dewi Sartika", item: "Gaun Pengantin", status: "shipped", price: "Rp 8.500.000", date: "3 Des 2025" },
    { id: "ORD-004", customer: "Andi Wijaya", item: "Blazer Kasual", status: "completed", price: "Rp 1.800.000", date: "28 Nov 2025" },
  ];

  const chats = [
    { id: 1, name: "Maya Putri", lastMessage: "Kapan gaun saya akan selesai?", time: "2 menit lalu", unread: true },
    { id: 2, name: "Reza Pratama", lastMessage: "Terima kasih atas informasinya!", time: "1 jam lalu", unread: false },
    { id: 3, name: "Dewi Sartika", lastMessage: "Sempurna, saya akan menunggu pengirimannya", time: "3 jam lalu", unread: false },
  ];

  // Generate notifications from sensor history
  const notifications = sensorHistory.slice(0, 5).map((data, index) => ({
    id: index,
    message: data.status === "danger" 
      ? `Jarak tangan terdeteksi ${data.distance}cm - BAHAYA!`
      : data.status === "warning"
      ? `Jarak tangan terdeteksi ${data.distance}cm - Waspada`
      : `Sensor aktif - Jarak ${data.distance}cm (Aman)`,
    time: new Date(data.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    type: data.status === "danger" ? "danger" : data.status === "warning" ? "warning" : "info",
  }));

  const filteredOrders = orderFilter === "all" ? orders : orders.filter(o => o.status === orderFilter);

  const handleLogout = () => navigate("/");

  const [tailorProfile, setTailorProfile] = useState({
    name: "Ahmad Sulaiman",
    email: "ahmad@example.com",
    phone: "+62 812 3456 7890",
    gender: "Laki-laki",
    specialty: "Jas Tradisional & Modern",
    experience: "15 tahun",
  });
  
  const [chatMessages, setChatMessages] = useState<Record<number, { id: number; sender: string; message: string; time: string }[]>>(chatMessagesData);

  const handleProfileSave = (data: typeof tailorProfile) => {
    setTailorProfile(data);
    toast({ title: "Profil berhasil diperbarui!" });
  };
  
  const handleSendMessage = () => {
    if (!chatMessage.trim() || !selectedChat) return;
    
    const newMessage = {
      id: Date.now(),
      sender: "tailor",
      message: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatMessages(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), newMessage]
    }));
    
    setChatMessage("");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "received": return <Clock className="w-4 h-4" />;
      case "pending": return <AlertCircle className="w-4 h-4" />;
      case "shipped": return <Truck className="w-4 h-4" />;
      case "completed": return <CheckCircle className="w-4 h-4" />;
      case "returns": return <RefreshCcw className="w-4 h-4" />;
      default: return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "received": return "Diterima";
      case "pending": return "Perlu Dikirim";
      case "shipped": return "Dikirim";
      case "completed": return "Selesai";
      case "returns": return "Pengembalian";
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "received": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "shipped": return "bg-purple-100 text-purple-800";
      case "completed": return "bg-green-100 text-green-800";
      case "returns": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getSensorStatusColor = () => {
    switch (sensorStatus) {
      case "danger": return "bg-red-500";
      case "warning": return "bg-yellow-500";
      case "safe": return "bg-green-500";
    }
  };

  const getSensorStatusText = () => {
    switch (sensorStatus) {
      case "danger": return "BAHAYA! Jauhkan tangan!";
      case "warning": return "Waspada - Jarak terlalu dekat";
      case "safe": return "Aman - Jarak normal";
    }
  };

  // Count warnings from history
  const dangerCount = sensorHistory.filter(d => d.status === "danger").length;
  const warningCount = sensorHistory.filter(d => d.status === "warning").length;

  return (
    <div className="min-h-screen bg-background flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Scissors className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-serif text-foreground">Panel Penjahit</span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <button key={item.label} onClick={() => { setActiveTab(item.tab); setSelectedChat(null); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.tab ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}>
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-border">
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors">
              <LogOut className="w-5 h-5" />
              Keluar
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-40 bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-accent">
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <h1 className="text-xl font-bold text-foreground">Dasbor Penjahit</h1>
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">P</div>
          </div>
        </header>

        <main className="p-6">
          {activeTab === "sensor" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-serif text-foreground">Monitor Keamanan Sensor</h2>
              
              {sensorError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500" />
                  <div>
                    <p className="font-medium text-red-900">Error Membaca Sensor</p>
                    <p className="text-sm text-red-700">{sensorError}</p>
                  </div>
                </div>
              )}
              
              {sensorLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-3 text-muted-foreground">Memuat data sensor...</span>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className={`rounded-xl p-6 text-white ${getSensorStatusColor()} transition-colors duration-300`}>
                      <div className="flex items-center justify-between mb-4">
                        <Activity className="w-8 h-8" />
                        <span className="text-sm font-medium uppercase">Status Real-time</span>
                      </div>
                      <p className="text-3xl font-bold mb-2">{sensorDistance} cm</p>
                      <p className="text-sm opacity-90">{getSensorStatusText()}</p>
                    </div>

                    <div className="bg-card rounded-xl border border-border p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Bell className="w-8 h-8 text-primary" />
                        <span className="text-sm font-medium text-muted-foreground">Peringatan Terakhir</span>
                      </div>
                      <p className="text-3xl font-bold text-foreground mb-2">{dangerCount + warningCount}</p>
                      <p className="text-sm text-muted-foreground">{dangerCount} bahaya, {warningCount} waspada</p>
                    </div>

                    <div className="bg-card rounded-xl border border-border p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Volume2 className="w-8 h-8 text-primary" />
                        <span className="text-sm font-medium text-muted-foreground">Peringatan Audio</span>
                      </div>
                      <p className="text-lg font-bold text-foreground mb-2">Aktif</p>
                      <p className="text-sm text-muted-foreground">Peringatan suara diaktifkan</p>
                    </div>
                  </div>

                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-semibold text-foreground mb-4">Visualisasi Jarak</h3>
                    <div className="relative h-8 bg-muted rounded-full overflow-hidden">
                      <div className={`absolute left-0 top-0 h-full transition-all duration-500 ${getSensorStatusColor()}`} style={{ width: `${Math.min(sensorDistance, 60) / 60 * 100}%` }} />
                      <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-foreground">{sensorDistance} cm / 60 cm (zona aman)</div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>0 cm (BAHAYA)</span><span>15 cm</span><span>25 cm</span><span>60 cm (AMAN)</span>
                    </div>
                  </div>

                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-semibold text-foreground mb-4">Notifikasi Real-time</h3>
                    {notifications.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">Belum ada data sensor</p>
                    ) : (
                      <div className="space-y-3">
                        {notifications.map((notif) => (
                          <div key={notif.id} className={`flex items-center gap-4 p-4 rounded-lg ${notif.type === "danger" ? "bg-red-50 border border-red-200" : notif.type === "warning" ? "bg-yellow-50 border border-yellow-200" : "bg-muted"}`}>
                            <div className={`w-3 h-3 rounded-full ${notif.type === "danger" ? "bg-red-500" : notif.type === "warning" ? "bg-yellow-500" : "bg-green-500"}`} />
                            <p className={`flex-1 text-sm ${notif.type === "danger" ? "text-red-800" : notif.type === "warning" ? "text-yellow-800" : "text-foreground"}`}>{notif.message}</p>
                            <span className="text-xs text-muted-foreground">{notif.time}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === "orders" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-serif text-foreground">Pesanan</h2>
              
              <div className="flex flex-wrap gap-2">
                {orderFilters.map((filter) => (
                  <Button key={filter.key} variant={orderFilter === filter.key ? "default" : "outline"} size="sm" onClick={() => setOrderFilter(filter.key)}>{filter.label}</Button>
                ))}
              </div>

              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-accent">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">ID Pesanan</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Pelanggan</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Barang</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Harga</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Tanggal</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-accent/50">
                          <td className="px-4 py-3 text-sm text-foreground font-medium">{order.id}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{order.customer}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{order.item}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {getStatusIcon(order.status)}
                              {getStatusLabel(order.status)}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-primary font-medium">{order.price}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">{order.date}</td>
                          <td className="px-4 py-3">
                            <Button variant="ghost" size="sm" onClick={() => { setSelectedOrder(order); setOrderDialogOpen(true); }}>Lihat</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "finance" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-2xl font-bold font-serif text-foreground">Keuangan Saya</h2>
                <div className="flex gap-2">
                  <select value={financeYear} onChange={(e) => setFinanceYear(e.target.value)} className="px-4 py-2 bg-card border border-border rounded-lg">
                    <option>2025</option><option>2024</option>
                  </select>
                  <select value={financeMonth} onChange={(e) => setFinanceMonth(e.target.value)} className="px-4 py-2 bg-card border border-border rounded-lg">
                    <option>Desember</option><option>November</option><option>Oktober</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <p className="text-sm text-muted-foreground">Total Saldo</p>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatRupiah(totalRevenue)}</div>
                    <p className="text-xs text-muted-foreground">
                      Akumulasi aktif
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <p className="text-sm text-muted-foreground">
                      Pendapatan Bulan Ini
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">Rp 7.600.000</div>
                    <p className="text-xs text-muted-foreground">
                      +12% dari bulan lalu
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <p className="text-sm text-muted-foreground">Total Order</p>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">48</div>
                    <p className="text-xs text-muted-foreground">
                      Order aktif & selesai
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <p className="text-sm text-muted-foreground">
                      Rata-rata Order
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">Rp 1.350.000</div>
                    <p className="text-xs text-muted-foreground">
                      Per transaksi
                    </p>
                  </CardContent>
                </Card>
              </div>
            <Card>
            <CardHeader>
              <CardTitle>Riwayat Transaksi</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Pelanggan</TableHead>
                    <TableHead>Layanan</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
  {filteredFinance.length > 0 ? (
    filteredFinance.map((order) => (
      <TableRow key={order.id}>
        <TableCell className="font-medium">{order.id}</TableCell>

        <TableCell>{order.customer}</TableCell>

        <TableCell>{order.service}</TableCell>

        <TableCell>{order.date}</TableCell>

        <TableCell>
          <span
            className={`px-2 py-1 text-xs rounded-full font-medium
              ${
                order.status === "completed"
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
          >
            {order.status === "completed" ? "Selesai" : "Diproses"}
          </span>
        </TableCell>

        <TableCell className="text-right font-semibold text-primary">
          {formatRupiah(order.total)}
        </TableCell>
      </TableRow>
    ))
  ) : (
    <TableRow>
      <TableCell
        colSpan={6}
        className="text-center text-muted-foreground py-8"
      >
        Tidak ada transaksi pada {financeMonth} {financeYear}
      </TableCell>
    </TableRow>
  )}
</TableBody>

              </Table>
            </CardContent>
          </Card>

            </div>
          )}

          {activeTab === "chat" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-serif text-foreground">Obrolan</h2>
              
              {!selectedChat ? (
                <div className="bg-card rounded-xl border border-border divide-y divide-border">
                  {chats.map((chat) => (
                    <div key={chat.id} onClick={() => setSelectedChat(chat)} className="p-4 flex items-center justify-between hover:bg-accent/50 cursor-pointer transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">{chat.name.charAt(0)}</div>
                        <div><p className="font-medium text-foreground">{chat.name}</p><p className="text-sm text-muted-foreground">{chat.lastMessage}</p></div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">{chat.time}</p>
                        {chat.unread && <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2" />}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-card rounded-xl border border-border h-[500px] flex flex-col">
                  <div className="p-4 border-b border-border flex items-center gap-3">
                    <Button variant="ghost" size="sm" onClick={() => setSelectedChat(null)}><ChevronLeft className="w-4 h-4" /></Button>
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">{selectedChat.name.charAt(0)}</div>
                    <div><h3 className="font-medium text-foreground">{selectedChat.name}</h3><p className="text-xs text-muted-foreground">Daring</p></div>
                  </div>
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {(chatMessages[selectedChat.id] || []).map((msg) => (
                      <div key={msg.id} className={`flex ${msg.sender === "tailor" ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${msg.sender === "tailor" ? "bg-primary text-primary-foreground rounded-br-md" : "bg-muted text-foreground rounded-bl-md"}`}>
                          <p className="text-sm">{msg.message}</p>
                          <p className={`text-xs mt-1 ${msg.sender === "tailor" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{msg.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-border">
                    <div className="flex gap-2">
                      <input type="text" value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ketik pesan..." className="flex-1 px-4 py-2 bg-background border border-border rounded-full text-sm" />
                      <Button size="icon" className="rounded-full" onClick={handleSendMessage}><MessageCircle className="w-4 h-4" /></Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-serif text-foreground">Profil</h2>
                <Button variant="outline" onClick={handleLogout} className="text-destructive hover:bg-destructive/10"><LogOut className="w-4 h-4 mr-2" />Keluar</Button>
              </div>
              
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-4xl font-bold text-primary-foreground">{tailorProfile.name.charAt(0)}</div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{tailorProfile.name}</h3>
                    <p className="text-primary">{tailorProfile.specialty}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-muted-foreground">⭐ Rating 4.9</span>
                      <span className="text-sm text-muted-foreground">• Pengalaman {tailorProfile.experience}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Nama Lengkap</label><input type="text" value={tailorProfile.name} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Email</label><input type="email" value={tailorProfile.email} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Nomor Telepon</label><input type="tel" value={tailorProfile.phone} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Jenis Kelamin</label><input type="text" value={tailorProfile.gender || ""} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Pengalaman</label><input type="text" value={tailorProfile.experience || ""} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Rating</label><input type="text" value="4.9/5" className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                </div>

                <div className="mt-6"><Button variant="default" onClick={() => setEditProfileOpen(true)}>Ubah Profil</Button></div>
              </div>
            </div>
          )}
        </main>
      </div>

      {sidebarOpen && <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      
      <OrderViewDialog order={selectedOrder} open={orderDialogOpen} onOpenChange={setOrderDialogOpen} type="tailor" />
      <EditProfileDialog open={editProfileOpen} onOpenChange={setEditProfileOpen} profileData={tailorProfile} onSave={handleProfileSave} userType="tailor" />
    </div>
  );
};

export default TailorDashboard;
