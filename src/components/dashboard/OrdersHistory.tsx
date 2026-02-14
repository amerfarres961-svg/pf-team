import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface Order {
  id: string;
  service_name: string;
  link: string;
  quantity: number;
  amount: number;
  status: string;
  created_at: string;
}

interface OrdersHistoryProps {
  orders: Order[];
}

const statusMap: Record<string, { label: string; color: string }> = {
  pending: { label: "قيد الانتظار", color: "bg-yellow-500/20 text-yellow-400" },
  processing: { label: "جاري التنفيذ", color: "bg-blue-500/20 text-blue-400" },
  completed: { label: "مكتمل", color: "bg-green-500/20 text-green-400" },
  cancelled: { label: "ملغي", color: "bg-red-500/20 text-red-400" },
  partial: { label: "جزئي", color: "bg-orange-500/20 text-orange-400" },
};

const OrdersHistory = ({ orders }: OrdersHistoryProps) => {
  const [search, setSearch] = useState("");

  const filtered = orders.filter(
    (o) =>
      o.service_name.includes(search) ||
      o.link.includes(search) ||
      o.id.includes(search)
  );

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="البحث في الطلبات.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-secondary border-border py-5 text-right pr-4 pl-12"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">لا توجد طلبات بعد</p>
          <p className="text-muted-foreground/60 text-sm mt-2">
            ابدأ بإنشاء طلب جديد من صفحة "طلب جديد"
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-right text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground bg-secondary/30">
                <th className="py-3 px-4">الحالة</th>
                <th className="py-3 px-4">المبلغ</th>
                <th className="py-3 px-4">الكمية</th>
                <th className="py-3 px-4">الرابط</th>
                <th className="py-3 px-4">الخدمة</th>
                <th className="py-3 px-4">المعرف</th>
                <th className="py-3 px-4">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-border/50 hover:bg-secondary/20 transition-colors"
                >
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        statusMap[order.status]?.color || ""
                      }`}
                    >
                      {statusMap[order.status]?.label || order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-primary font-semibold">
                    EGP {order.amount}
                  </td>
                  <td className="py-3 px-4">{order.quantity}</td>
                  <td className="py-3 px-4 text-muted-foreground max-w-[180px] truncate">
                    {order.link}
                  </td>
                  <td className="py-3 px-4">{order.service_name}</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">
                    {order.id.slice(0, 8)}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(order.created_at).toLocaleDateString("ar-EG")}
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

export default OrdersHistory;
