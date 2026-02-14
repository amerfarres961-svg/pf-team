import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, Info, ChevronDown, ChevronUp, Hash } from "lucide-react";
import { servicesData } from "@/data/servicesData";

const ServicesList = () => {
  const [search, setSearch] = useState("");
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});

  const filteredCategories = servicesData
    .map((cat) => ({
      ...cat,
      services: cat.services.filter(
        (s) =>
          s.name.includes(search) ||
          s.id.toString().includes(search) ||
          cat.name.includes(search)
      ),
    }))
    .filter((cat) => cat.services.length > 0);

  const totalServices = servicesData.reduce((sum, cat) => sum + cat.services.length, 0);

  const toggleCat = (name: string) => {
    setExpandedCats((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="space-y-6">
      {/* Stats bar */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2">
          <Hash className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">إجمالي الخدمات:</span>
          <span className="font-bold text-primary">{totalServices}</span>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2">
          <span className="text-sm text-muted-foreground">التصنيفات:</span>
          <span className="font-bold text-primary">{servicesData.length}</span>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="البحث عن خدمة أو رقم المعرف.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-card border-border py-6 text-right pr-4 pl-12 rounded-xl"
        />
      </div>

      {/* Categories & Services */}
      {filteredCategories.map((cat) => {
        const isExpanded = expandedCats[cat.name] !== false; // default open
        return (
          <div key={cat.name} className="rounded-xl overflow-hidden border border-border">
            {/* Category Header */}
            <button
              onClick={() => toggleCat(cat.name)}
              className="w-full bg-primary text-primary-foreground px-6 py-3 flex items-center justify-between hover:bg-primary/90 transition-colors"
            >
              <div className="flex items-center gap-2">
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
                <span className="text-xs bg-primary-foreground/20 px-2 py-0.5 rounded-full">
                  {cat.services.length} خدمة
                </span>
              </div>
              <span className="font-bold text-sm">{cat.name}</span>
            </button>

            {/* Table */}
            {isExpanded && (
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground bg-card/50">
                      <th className="py-3 px-4 text-xs">الوصف</th>
                      <th className="py-3 px-4 text-xs">متوسط الوقت</th>
                      <th className="py-3 px-4 text-xs">الحد الأقصى للطلب</th>
                      <th className="py-3 px-4 text-xs">السعر لكل 1000</th>
                      <th className="py-3 px-4 text-xs">الخدمة</th>
                      <th className="py-3 px-4 text-xs">المعرف</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.services.map((service, idx) => (
                      <tr
                        key={service.id}
                        className={`border-b border-border/30 hover:bg-primary/5 transition-colors ${
                          idx % 2 === 0 ? "bg-card/30" : ""
                        }`}
                      >
                        <td className="py-3 px-4">
                          <button className="w-7 h-7 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors">
                            <Info className="w-3.5 h-3.5 text-primary" />
                          </button>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground text-xs">
                          {service.avgTime || "-"}
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <span className="text-primary font-medium">
                            {service.min.toLocaleString()}
                          </span>
                          <span className="text-muted-foreground"> - </span>
                          <span className="text-primary font-medium">
                            {service.max.toLocaleString()}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="bg-primary/10 text-primary font-bold text-xs px-2 py-1 rounded-md">
                            EGP {service.price}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs leading-relaxed max-w-xs">
                          {service.name}
                        </td>
                        <td className="py-3 px-4">
                          <span className="bg-secondary text-foreground font-mono text-xs px-2 py-1 rounded">
                            {service.id}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ServicesList;
