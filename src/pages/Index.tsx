
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Calendar, User, Edit3, Plus, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("To-Do");
  const { user, loading, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/notes');
    }
  }, [user, navigate]);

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
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20"></div>
        <div className="relative max-w-6xl mx-auto px-6 py-20">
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
              
              <div className="space-y-4">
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
              </div>
              
              <p className="text-sm text-gray-400 text-center">
                By continuing, you agree to our Terms of Service and Privacy Policy.
              </p>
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

      {/* App Preview Section */}
      <div className="relative py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Experience EveryNote</h2>
            <p className="text-xl text-gray-400">A preview of your future writing companion</p>
          </div>
          
          <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm p-6 rounded-2xl">
            {/* App Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input 
                    placeholder="Search your note" 
                    className="pl-10 bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-xl w-64 px-3 py-2"
                    readOnly
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                  <Calendar className="w-5 h-5" />
                </Button>
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {["General", "Meeting", "To-Do"].map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "secondary"}
                  className={`px-4 py-2 rounded-full cursor-pointer transition-all ${
                    selectedCategory === category 
                      ? "bg-white text-black" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
              <Badge className="px-4 py-2 rounded-full bg-gray-700 text-gray-300 hover:bg-gray-600 cursor-pointer">
                <Plus className="w-3 h-3 mr-1" />
                Create Category
              </Badge>
            </div>

            {/* Note Date */}
            <div className="mb-4">
              <p className="text-gray-400 text-sm">25 Apr, 2025</p>
            </div>

            {/* Note Editor */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold italic text-gray-300">What's on your mind today?</h3>
              
              <div className="bg-gray-800/50 rounded-xl p-4 min-h-64 border border-gray-700">
                <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-gray-700">
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white p-2">
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white p-2 font-bold">
                    B
                  </Button>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white p-2 italic">
                    I
                  </Button>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white p-2">
                    <span className="text-sm">Aa</span>
                  </Button>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white p-2">
                    <span className="underline">U</span>
                  </Button>
                </div>
                
                <div className="text-gray-300 leading-relaxed">
                  <p className="mb-4">Start writing your thoughts here...</p>
                  <div className="flex items-center gap-2 text-purple-400">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm">AI-powered insights available</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gradient-to-b from-transparent to-gray-900/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">Why Choose EveryNote?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gray-900/30 border-gray-700 p-6 text-center hover:bg-gray-900/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
              <p className="text-gray-400">Get intelligent insights and suggestions as you write</p>
            </Card>
            
            <Card className="bg-gray-900/30 border-gray-700 p-6 text-center hover:bg-gray-900/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Edit3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rich Text Editor</h3>
              <p className="text-gray-400">Express yourself with powerful formatting options</p>
            </Card>
            
            <Card className="bg-gray-900/30 border-gray-700 p-6 text-center hover:bg-gray-900/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sync Everywhere</h3>
              <p className="text-gray-400">Access your notes across all your devices seamlessly</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
