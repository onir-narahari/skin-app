import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import ScoreIndicator from "./score-indicator";
import EffectCard, { EffectCardData } from "./effect-card";
import SwapSuggestion, { SwapSuggestionData } from "./swap-suggestion";
import { ArrowLeft, Share2, Save, Sparkles } from "lucide-react";

interface ResultsScreenProps {
  imageUrl: string;
  score: number;
  effects: EffectCardData[];
  suggestions: SwapSuggestionData[];
  onBack: () => void;
  onAnalyzeAnother: () => void;
}

export default function ResultsScreen({
  imageUrl,
  score,
  effects,
  suggestions,
  onBack,
  onAnalyzeAnother,
}: ResultsScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-pink-100">
        <div className="p-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="rounded-full hover:bg-pink-50"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-lg font-semibold text-gray-800">Your Results</h2>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-pink-50"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-73px)]">
        <div className="p-6 space-y-8 pb-24">
          {/* Meal Image */}
          <div className="relative w-full max-w-md mx-auto">
            <img
              src={imageUrl}
              alt="Analyzed meal"
              className="w-full aspect-square object-cover rounded-3xl shadow-xl"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/10 to-transparent" />
          </div>

          {/* Score Indicator */}
          <div className="flex justify-center py-4">
            <ScoreIndicator score={score} />
          </div>

          {/* Effects Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400" />
              <h3 className="text-xl font-serif font-bold text-gray-800">
                Skin Impact Analysis
              </h3>
            </div>
            <div className="space-y-3">
              {effects.map((effect) => (
                <EffectCard key={effect.id} effect={effect} />
              ))}
            </div>
          </div>

          {/* Swap Suggestions */}
          {suggestions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-bold text-gray-800">
                Better Alternatives
              </h3>
              <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
                {suggestions.map((suggestion) => (
                  <SwapSuggestion key={suggestion.id} suggestion={suggestion} />
                ))}
              </div>
            </div>
          )}

          {/* Explanation */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-pink-100">
            <h4 className="font-semibold text-gray-800 mb-2">Understanding Your Results</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Your skin score is calculated based on the nutritional content and ingredients in your meal. 
              We analyze factors like antioxidants, omega-3s, sugar content, and inflammatory ingredients 
              to give you a comprehensive view of how this meal may affect your skin health.
            </p>
          </div>
        </div>
      </ScrollArea>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-pink-100 p-4">
        <div className="flex gap-3 max-w-md mx-auto">
          <Button
            variant="outline"
            size="lg"
            className="flex-1 h-12 rounded-full border-2 border-pink-300 hover:bg-pink-50"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button
            size="lg"
            onClick={onAnalyzeAnother}
            className="flex-1 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 shadow-lg shadow-pink-200"
          >
            Analyze Another
          </Button>
        </div>
      </div>
    </div>
  );
}
