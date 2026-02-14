import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Users, DollarSign, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UserProfile {
  id: string;
  user_id: string;
  username: string;
  balance: number;
  created_at: string;
}

const AdminPanel = () => {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [search, setSearch] = useState("");
  const [addAmounts, setAddAmounts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setProfiles(data as UserProfile[]);
    if (error) console.error(error);
    setLoading(false);
  };

  const handleAddBalance = async (profile: UserProfile) => {
    const amount = parseFloat(addAmounts[profile.user_id] || "0");
    if (!amount || amount <= 0) {
      toast({ title: "خطأ", description: "أدخل مبلغ صحيح", variant: "destructive" });
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({ balance: profile.balance + amount })
      .eq("user_id", profile.user_id);

    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "تم!", description: `تم إضافة EGP ${amount} لـ ${profile.username}` });
      setAddAmounts((prev) => ({ ...prev, [profile.user_id]: "" }));
      fetchProfiles();
    }
  };

  const filtered = profiles.filter(
    (p) =>
      p.username.toLowerCase().includes(search.toLowerCase()) ||
      p.user_id.includes(search)
  );

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div className="text-right flex-1">
            <p className="text-sm text-muted-foreground">إجمالي المستخدمين</p>
            <p className="text-2xl font-bold text-foreground">{profiles.length}</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-primary" />
          </div>
          <div className="text-right flex-1">
            <p className="text-sm text-muted-foreground">إجمالي الأرصدة</p>
            <p className="text-2xl font-bold text-foreground">
              EGP {profiles.reduce((sum, p) => sum + p.balance, 0).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="البحث عن مستخدم.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-secondary border-border py-5 text-right pr-4 pl-12"
        />
      </div>

      {/* Users Table */}
      {loading ? (
        <p className="text-center text-muted-foreground py-8">جاري التحميل...</p>
      ) : (
        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-right text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground bg-secondary/30">
                <th className="py-3 px-4">إضافة رصيد</th>
                <th className="py-3 px-4">الرصيد</th>
                <th className="py-3 px-4">اسم المستخدم</th>
                <th className="py-3 px-4">تاريخ التسجيل</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((profile) => (
                <tr
                  key={profile.user_id}
                  className="border-b border-border/50 hover:bg-secondary/20 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleAddBalance(profile)}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        إضافة
                      </Button>
                      <Input
                        type="number"
                        placeholder="المبلغ"
                        value={addAmounts[profile.user_id] || ""}
                        onChange={(e) =>
                          setAddAmounts((prev) => ({
                            ...prev,
                            [profile.user_id]: e.target.value,
                          }))
                        }
                        className="w-24 bg-secondary border-border text-right h-8"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-primary">
                    EGP {profile.balance.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 font-medium">{profile.username}</td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(profile.created_at).toLocaleDateString("ar-EG")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
