import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {user ? (
          <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            <Link to="/dashboard">لوحة التحكم</Link>
          </Button>
        ) : (
          <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            <Link to="/signup">
              <User className="w-4 h-4" />
              إنشاء حساب
            </Link>
          </Button>
        )}
        <div className="flex items-center gap-8">
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">API</a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">الخدمات</a>
        </div>
        <Link to="/">
          <h1 className="text-2xl font-extrabold gradient-text tracking-wide">PF Team</h1>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
