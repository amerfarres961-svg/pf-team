import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Lock, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      toast({ title: "خطأ", description: "يرجى ملء جميع الحقول", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await signUp(email, password, username);
    setLoading(false);

    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "تم بنجاح", description: "تم إنشاء حسابك! يرجى التحقق من بريدك الإلكتروني لتفعيل الحساب." });
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="glass-card rounded-2xl p-8 w-full max-w-md">
        <Link to="/" className="block text-center mb-6">
          <h1 className="text-2xl font-extrabold gradient-text">PF Team</h1>
        </Link>
        <h2 className="text-2xl font-bold text-center mb-2">إنشاء حساب</h2>
        <p className="text-muted-foreground text-center text-sm mb-8">أنشئ حسابك الآن وابدأ</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="اسم المستخدم"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground pr-4 pl-12 py-6 text-right"
            />
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
          </div>

          <div className="relative">
            <Input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground pr-4 pl-12 py-6 text-right"
            />
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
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

          <Button type="submit" disabled={loading} className="w-full py-6 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90">
            {loading ? "جاري الإنشاء..." : "إنشاء حساب"}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            لديك حساب بالفعل؟{" "}
            <Link to="/login" className="text-primary hover:underline font-semibold">تسجيل الدخول</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
