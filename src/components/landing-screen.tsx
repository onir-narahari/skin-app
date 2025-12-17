import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface LandingScreenProps {
  onGetStarted: () => void;
}

export default function LandingScreen({ onGetStarted }: LandingScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Logo/Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center shadow-lg shadow-pink-200">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Hero Text */}
        <div className="space-y-4">
          <h1 className="text-5xl font-serif font-bold text-gray-800 leading-tight">
            Glow Feed
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Discover how your meals affect your skin
          </p>
        </div>

        {/* Value Proposition */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 shadow-lg shadow-pink-100 border border-pink-100">
          <p className="text-gray-700 leading-relaxed">
            Snap a photo of your meal and get personalized insights on how it impacts your skin's health, glow, and vitality.
          </p>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onGetStarted}
          size="lg"
          className="w-full h-14 text-lg rounded-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 shadow-lg shadow-pink-200 transition-all duration-300 hover:shadow-xl hover:shadow-pink-300"
        >
          Start Your Glow Journey
        </Button>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 pt-4">
          {[
            { label: "Instant Analysis", icon: "⚡" },
            { label: "Skin Insights", icon: "✨" },
            { label: "Smart Tips", icon: "💡" },
          ].map((feature) => (
            <div
              key={feature.label}
              className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 text-center"
            >
              <div className="text-2xl mb-2">{feature.icon}</div>
              <p className="text-xs text-gray-600 font-medium">{feature.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
