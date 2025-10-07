import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/dashboard");
      }
    });
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted">
      <div className="text-center space-y-6 px-4">
        <div className="flex justify-center mb-8">
          <div className="rounded-full bg-primary/10 p-6">
            <FileText className="h-16 w-16 text-primary" />
          </div>
        </div>
        <h1 className="text-5xl font-bold tracking-tight">Resume Builder</h1>
        <p className="text-xl text-muted-foreground max-w-md mx-auto">
          Create professional resumes in minutes with our easy-to-use builder
        </p>
        <div className="pt-4">
          <Button size="lg" onClick={() => navigate("/auth")}>
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
