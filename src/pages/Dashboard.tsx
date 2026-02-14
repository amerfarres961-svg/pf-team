import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import NewOrder from "@/components/dashboard/NewOrder";
import ServicesList from "@/components/dashboard/ServicesList";
import OrdersHistory from "@/components/dashboard/OrdersHistory";
import AddFunds from "@/components/dashboard/AddFunds";
import SupportPage from "@/components/dashboard/SupportPage";
import AdminPanel from "@/components/dashboard/AdminPanel";

interface Profile {
  username: string;
  balance: number;
}

interface Order {
  id: string;
  service_name: string;
  link: string;
  quantity: number;
  amount: number;
  status: string;
  created_at: string;
}

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchOrders();
      checkAdmin();
    }
  }, [user]);

  const checkAdmin = async () => {
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user!.id)
      .eq("role", "admin")
      .maybeSingle();
    setIsAdmin(!!data);
  };

  const fetchProfile = async () => {
    const { data } = await supabase
      .from("profiles")
      .select("username, balance")
      .eq("user_id", user!.id)
      .maybeSingle();
    if (data) setProfile(data);
  };

  const fetchOrders = async () => {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user!.id)
      .order("created_at", { ascending: false });
    if (data) setOrders(data as Order[]);
  };

  if (authLoading || !user) return null;

  const renderPage = () => {
    const path = location.pathname;
    switch (path) {
      case "/dashboard/services":
        return <ServicesList />;
      case "/dashboard/orders":
        return <OrdersHistory orders={orders} />;
      case "/dashboard/funds":
        return <AddFunds />;
      case "/dashboard/support":
        return <SupportPage />;
      case "/dashboard/admin":
        return isAdmin ? <AdminPanel /> : <NewOrder userId={user.id} profile={profile} onOrderCreated={() => { fetchOrders(); fetchProfile(); }} />;
      default:
        return (
          <NewOrder
            userId={user.id}
            profile={profile}
            onOrderCreated={() => {
              fetchOrders();
              fetchProfile();
            }}
          />
        );
    }
  };

  return (
    <DashboardLayout profile={profile} isAdmin={isAdmin}>
      {renderPage()}
    </DashboardLayout>
  );
};

export default Dashboard;
