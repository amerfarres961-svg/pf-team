import { UserPlus, Wallet, Settings, PartyPopper } from "lucide-react";

const steps = [
  { icon: UserPlus, title: "انشئ حساب", desc: "ابدأ بالتسجيل ثم سجل الدخول إلى حسابك" },
  { icon: Wallet, title: "إضافة الأموال", desc: "الخطوة التالية هي اختيار طريقة الدفع وإضافة الأموال" },
  { icon: Settings, title: "اختر خدمة", desc: "اختر الخدمات التي تريدها وقم بسهولة بوضع طلباتك" },
  { icon: PartyPopper, title: "استمتع بنتائج رائعة", desc: "سيتم إبلاغك بمجرد اكتمال طلبك!" },
];

const HowToUse = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-2">كيفية الاستخدام</h2>
        <p className="text-muted-foreground text-center mb-16">
          أربع خطوات للارتقاء علي مواقع التواصل الاجتماعي
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-8 text-center hover:border-primary/40 transition-colors group"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              <div className="mt-4 text-3xl font-extrabold text-primary/20">{i + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToUse;
