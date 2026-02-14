import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { User, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "خطأ", description: "يرجى ملء جميع الحقول", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      toast({ title: "خطأ في تسجيل الدخول", description: error.message, variant: "destructive" });
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="glass-card rounded-2xl p-8 w-full max-w-md">
        <Link to="/" className="block text-center mb-6">
          <h1 className="text-2xl font-extrabold gradient-text">PF Team</h1>
        </Link>
        <h2 className="text-2xl font-bold text-center mb-2">تسجيل الدخول</h2>
        <p className="text-muted-foreground text-center text-sm mb-8">الرجاء عدم مشاركة كلمة المرور الخاصة بك</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground pr-4 pl-12 py-6 text-right"
            />
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
          </div>

          <div className="relative">
            <Input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground pr-4 pl-12 py-6 text-right"
            />
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
          </div>

          <div className="flex items-center justify-between">
            <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors">هل نسيت كلمة المرور؟</a>
            <div className="flex items-center gap-2">
              <label htmlFor="remember" className="text-sm text-muted-foreground">تذكرني</label>
              <Checkbox id="remember" />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full py-6 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90">
            {loading ? "جاري الدخول..." : "تسجيل الدخول"}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            ليس لديك حساب؟{" "}
            <Link to="/signup" className="text-primary hover:underline font-semibold">إنشاء حساب</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
