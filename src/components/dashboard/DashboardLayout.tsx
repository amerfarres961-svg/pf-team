import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Plus,
  List,
  ShoppingCart,
  Wallet,
  LogOut,
  Menu,
  X,
  User,
  HelpCircle,
  Shield,
} from "lucide-react";

interface Profile {
  username: string;
  balance: number;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  profile: Profile | null;
  isAdmin?: boolean;
}

const navItems = [
  { path: "/dashboard", label: "طلب جديد", icon: Plus },
  { path: "/dashboard/services", label: "الخدمات", icon: List },
  { path: "/dashboard/orders", label: "الطلبات", icon: ShoppingCart },
  { path: "/dashboard/funds", label: "إضافة رصيد", icon: Wallet },
  { path: "/dashboard/support", label: "الدعم", icon: HelpCircle },
];

const DashboardLayout = ({ children, profile, isAdmin }: DashboardLayoutProps) => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const allNavItems = isAdmin
    ? [...navItems, { path: "/dashboard/admin", label: "لوحة الأدمن", icon: Shield }]
    : navItems;

  return (
    <div className="min-h-screen bg-background flex" dir="rtl">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 right-0 h-full w-64 bg-card border-l border-border z-50 transform transition-transform duration-300 lg:transform-none ${
          sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-muted-foreground"
              >
                <X className="w-5 h-5" />
              </button>
              <h1
                className="text-2xl font-extrabold gradient-text cursor-pointer"
                onClick={() => navigate("/")}
              >
                PF Team
              </h1>
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3 justify-end mb-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">
                  {profile?.username || "المستخدم"}
                </p>
                {isAdmin && (
                  <span className="text-xs text-primary font-bold">أدمن</span>
                )}
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="bg-secondary rounded-lg px-4 py-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">الرصيد</p>
              <p className="text-xl font-bold text-primary">
                EGP {profile?.balance?.toFixed(2) || "0.00"}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-3 space-y-1">
            {allNavItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Sign Out */}
          <div className="p-3 border-t border-border">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/dashboard/funds")}
              className="gap-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Wallet className="w-4 h-4" />
              إضافة رصيد
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-foreground"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-lg font-bold text-foreground">
              {allNavItems.find((item) => item.path === location.pathname)?.label ||
                "لوحة التحكم"}
            </h2>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
