import { Smartphone, Zap, Award, HeadphonesIcon } from "lucide-react";

const features = [
  { icon: Smartphone, title: "متوافق مع الأجهزة المحمولة", desc: "ستتمتع بتجربة فريدة مع الواجهة المتوافقة مع كافة الأجهزة" },
  { icon: Zap, title: "ارسال فوري", desc: "خدماتنا ترسل لحظيا دون اي مشاكل" },
  { icon: Award, title: "جودة عالية", desc: "نحن نقدم أفضل خدمة من خلال اختبار وتحديث الخدمات باستمرار" },
  { icon: HeadphonesIcon, title: "دعم احترافي", desc: "ينتظرك فريقنا المحترف الذي يعمل على مدار الساعة طوال أيام الأسبوع" },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-2">لماذا تختار موقعنا</h2>
        <p className="text-muted-foreground text-center mb-16">
          هناك العديد من الأسباب التي تجعل موقعنا دائمًا في المقدمة
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="text-center group">
              <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all group-hover:scale-110">
                <feature.icon className="w-9 h-9 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
