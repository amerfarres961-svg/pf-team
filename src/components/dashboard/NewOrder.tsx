import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Info } from "lucide-react";
import { servicesData } from "@/data/servicesData";

interface Profile {
  username: string;
  balance: number;
}

interface NewOrderProps {
  userId: string;
  profile: Profile | null;
  onOrderCreated: () => void;
}

const allServices = servicesData.flatMap((c) => c.services);

const NewOrder = ({ userId, profile, onOrderCreated }: NewOrderProps) => {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selectedService = allServices.find(
    (s) => s.id.toString() === selectedServiceId
  );

  const filteredServices = servicesData.find(
    (c) => c.name === selectedCategory
  )?.services;

  const totalCost = selectedService
    ? (selectedService.price * (parseInt(quantity) || 0)) / 1000
    : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedService || !link || !quantity) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول",
        variant: "destructive",
      });
      return;
    }

    const qty = parseInt(quantity);
    if (qty < selectedService.min || qty > selectedService.max) {
      toast({
        title: "خطأ",
        description: `الكمية يجب أن تكون بين ${selectedService.min} و ${selectedService.max}`,
        variant: "destructive",
      });
      return;
    }

    if (profile && totalCost > profile.balance) {
      toast({
        title: "رصيد غير كافي",
        description: "يرجى شحن رصيدك أولاً",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("orders").insert({
      user_id: userId,
      service_name: selectedService.name,
      link,
      quantity: qty,
      amount: totalCost,
    });
    setSubmitting(false);

    if (error) {
      toast({
        title: "خطأ",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "تم!", description: "تم إنشاء الطلب بنجاح" });
      setSelectedCategory("");
      setSelectedServiceId("");
      setLink("");
      setQuantity("");
      onOrderCreated();
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Category */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground block text-right">
            التصنيف
          </label>
          <Select
            value={selectedCategory}
            onValueChange={(val) => {
              setSelectedCategory(val);
              setSelectedServiceId("");
            }}
          >
            <SelectTrigger className="bg-secondary border-border py-6 text-right">
              <SelectValue placeholder="اختر التصنيف" />
            </SelectTrigger>
            <SelectContent>
              {servicesData.map((cat) => (
                <SelectItem key={cat.name} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Service */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground block text-right">
            الخدمة
          </label>
          <Select
            value={selectedServiceId}
            onValueChange={setSelectedServiceId}
            disabled={!selectedCategory}
          >
            <SelectTrigger className="bg-secondary border-border py-6 text-right">
              <SelectValue placeholder="اختر الخدمة" />
            </SelectTrigger>
            <SelectContent>
              {filteredServices?.map((s) => (
                <SelectItem key={s.id} value={s.id.toString()}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Service info */}
        {selectedService && (
          <div className="bg-secondary/50 rounded-xl p-4 border border-border space-y-2 text-right text-sm">
            <div className="flex items-center gap-2 justify-end text-primary">
              <span className="font-bold">معلومات الخدمة</span>
              <Info className="w-4 h-4" />
            </div>
            <div className="flex justify-between">
              <span className="text-foreground">EGP {selectedService.price}</span>
              <span className="text-muted-foreground">السعر لكل 1000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground">
                {selectedService.min.toLocaleString()} - {selectedService.max.toLocaleString()}
              </span>
              <span className="text-muted-foreground">الحد الأدنى - الأقصى</span>
            </div>
            {selectedService.avgTime && (
              <div className="flex justify-between">
                <span className="text-foreground">{selectedService.avgTime}</span>
                <span className="text-muted-foreground">متوسط الوقت</span>
              </div>
            )}
          </div>
        )}

        {/* Link */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground block text-right">
            الرابط
          </label>
          <Input
            placeholder="أدخل رابط الحساب أو المنشور"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="bg-secondary border-border py-6 text-right"
          />
        </div>

        {/* Quantity */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground block text-right">
            الكمية
          </label>
          <Input
            type="number"
            placeholder={
              selectedService
                ? `الحد الأدنى: ${selectedService.min} - الحد الأقصى: ${selectedService.max}`
                : "أدخل الكمية"
            }
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="bg-secondary border-border py-6 text-right"
            min={selectedService?.min || 1}
            max={selectedService?.max}
          />
        </div>

        {/* Total */}
        {selectedService && quantity && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">التكلفة الإجمالية</p>
            <p className="text-2xl font-bold text-primary">
              EGP {totalCost.toFixed(4)}
            </p>
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          disabled={submitting}
          className="w-full py-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base"
        >
          {submitting ? "جاري الإرسال..." : "إرسال الطلب"}
        </Button>
      </form>
    </div>
  );
};

export default NewOrder;
