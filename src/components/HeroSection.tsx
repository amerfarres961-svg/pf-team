import { Monitor, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import LoginForm from "./LoginForm";
import { useAuth } from "@/contexts/AuthContext";

const HeroSection = () => {
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Decorative dots */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="glow-dot"
          style={{
            top: `${10 + (i * 4.5) % 90}%`,
            left: `${5 + (i * 7.3) % 90}%`,
            opacity: 0.3 + (i % 5) * 0.1,
          }}
        />
      ))}

      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        {/* Login Form or Dashboard Link */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start order-2 lg:order-1">
          {user ? (
            <div className="glass-card rounded-2xl p-8 w-full max-w-md text-center">
              <h2 className="text-2xl font-bold mb-4">مرحباً بعودتك!</h2>
              <Button asChild className="w-full py-6 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/dashboard">الذهاب للوحة التحكم</Link>
              </Button>
            </div>
          ) : (
            <LoginForm />
          )}
        </div>

        {/* Hero Content */}
        <div className="w-full lg:w-1/2 text-right order-1 lg:order-2">
          <p className="text-lg text-muted-foreground mb-2">سيرفر PF Team</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            <span className="gradient-text">جميع خدمات السوشيال</span>
            <br />
            <span className="gradient-text">ميديا في مكان واحد فقط</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            لدينا أفضل وأسرع الخدمات، نحن نقدم الخدمة بسياسة أسعار في متناول الجميع
          </p>

          <div className="flex gap-4 justify-end mb-12">
            <Button asChild variant="outline" className="border-border text-foreground hover:bg-secondary px-8 py-6 text-base">
              <Link to="/signup">إنشاء حساب</Link>
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-bold">
              الخدمات
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-12 justify-end">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-muted-foreground text-sm">عملاء يثقون بنا</p>
                <p className="text-2xl font-bold text-foreground">+18007</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div>
                <p className="text-muted-foreground text-sm">طلبات مكتملة</p>
                <p className="text-2xl font-bold text-foreground">+804455</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Monitor className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
