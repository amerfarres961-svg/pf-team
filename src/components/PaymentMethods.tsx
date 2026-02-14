import { Shield } from "lucide-react";

const PaymentMethods = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Shield className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-bold">طرق دفع آمنة</h2>
        </div>
        <p className="text-muted-foreground mb-12">
          لدينا كل طرق الدفع الشائعة. ويمكن إدراج المزيد عند الطلب
        </p>

        <div className="flex flex-wrap gap-6 justify-center items-center">
          {["Visa", "Mastercard", "PayPal", "Apple Pay", "Vodafone Cash"].map((method) => (
            <div
              key={method}
              className="glass-card rounded-xl px-8 py-4 hover:border-primary/40 transition-colors"
            >
              <span className="text-foreground font-semibold">{method}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PaymentMethods;
