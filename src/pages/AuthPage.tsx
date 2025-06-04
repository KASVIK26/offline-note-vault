
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";

const AuthPage = () => {
  const { user, loading, signInWithGoogle } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/notes" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20"></div>
        <div className="relative max-w-4xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  EveryNote
                </h1>
                <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed">
                  Capture your thoughts, your way. Text, voice, or media—EveryNote makes it effortless to record your day and reflect with AI-powered clarity.
                </p>
              </div>
              
              <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm p-6 space-y-4">
                <Button 
                  className="w-full bg-white text-black hover:bg-gray-100 py-3 text-lg font-medium rounded-xl flex items-center justify-center gap-3"
                  onClick={signInWithGoogle}
                >
                  <img src="/lovable-uploads/bfb73576-d11a-4d47-9026-075df4c172eb.png" alt="Google" className="w-5 h-5" />
                  Log In with Google
                </Button>
                <Button 
                  className="w-full bg-gray-800 hover:bg-gray-700 border border-gray-600 py-3 text-lg font-medium rounded-xl flex items-center justify-center gap-3"
                  disabled
                >
                  <img src="/lovable-uploads/7f2f3511-9bfb-4885-9c8f-1b70f45b29a5.png" alt="Apple" className="w-5 h-5" />
                  Log In with Apple
                </Button>
                
                <p className="text-sm text-gray-400 text-center">
                  By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
              </Card>
            </div>
            
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-blue-500/30 rounded-full blur-3xl"></div>
                <img 
                  src="/lovable-uploads/2615dc6b-d9d7-4f7c-a707-ef1b1b680919.png" 
                  alt="Vintage Typewriter" 
                  className="relative w-80 h-80 object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
