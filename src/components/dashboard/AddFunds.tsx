import { CreditCard, Smartphone, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const paymentMethods = [
  { id: "vodafone", name: "فودافون كاش", icon: Smartphone, color: "text-red-400" },
  { id: "instapay", name: "انستا باي", icon: Banknote, color: "text-green-400" },
  { id: "card", name: "بطاقة ائتمان", icon: CreditCard, color: "text-blue-400" },
];

const AddFunds = () => {
  const { toast } = useToast();
  const [selectedMethod, setSelectedMethod] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMethod || !amount) {
      toast({
        title: "خطأ",
        description: "يرجى اختيار طريقة الدفع وإدخال المبلغ",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "تم إرسال الطلب",
      description: "سيتم مراجعة طلب الشحن وإضافة الرصيد خلال دقائق",
    });
    setSelectedMethod("");
    setAmount("");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Payment Methods */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-right">اختر طريقة الدفع</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-6 rounded-xl border transition-all text-center space-y-3 ${
                selectedMethod === method.id
                  ? "border-primary bg-primary/10"
                  : "border-border bg-secondary/30 hover:border-primary/40"
              }`}
            >
              <method.icon className={`w-10 h-10 mx-auto ${method.color}`} />
              <p className="font-semibold text-foreground">{method.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Amount */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground block text-right">
            المبلغ (EGP)
          </label>
          <Input
            type="number"
            placeholder="أدخل المبلغ"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-secondary border-border py-6 text-right"
            min={10}
          />
        </div>

        {/* Quick amounts */}
        <div className="flex gap-2 flex-wrap justify-end">
          {[50, 100, 200, 500, 1000].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(val.toString())}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                amount === val.toString()
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-secondary/30 text-muted-foreground hover:border-primary/40"
              }`}
            >
              EGP {val}
            </button>
          ))}
        </div>

        {selectedMethod === "vodafone" && (
          <div className="bg-secondary/50 rounded-xl p-4 border border-border text-right space-y-2">
            <p className="text-sm text-foreground font-semibold">
              تعليمات فودافون كاش:
            </p>
            <p className="text-sm text-muted-foreground">
              1. أرسل المبلغ على الرقم: <span className="text-primary font-bold">01XXXXXXXXX</span>
            </p>
            <p className="text-sm text-muted-foreground">
              2. أرسل صورة التحويل في الدعم
            </p>
          </div>
        )}

        <Button
          type="submit"
          className="w-full py-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base"
        >
          إرسال طلب الشحن
        </Button>
      </form>
    </div>
  );
};

export default AddFunds;
