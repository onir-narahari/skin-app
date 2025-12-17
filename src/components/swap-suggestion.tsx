export interface SwapSuggestionData {
  id: string;
  currentFood: string;
  suggestedFood: string;
  benefit: string;
  imageUrl: string;
}

interface SwapSuggestionProps {
  suggestion: SwapSuggestionData;
}

export default function SwapSuggestion({ suggestion }: SwapSuggestionProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-md border border-pink-100 min-w-[280px]">
      {/* Image */}
      <div className="relative w-full h-40 rounded-xl overflow-hidden mb-3">
        <img
          src={suggestion.imageUrl}
          alt={suggestion.suggestedFood}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-500 line-through">{suggestion.currentFood}</span>
          <span className="text-pink-400">→</span>
          <span className="font-semibold text-gray-800">{suggestion.suggestedFood}</span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          {suggestion.benefit}
        </p>
      </div>
    </div>
  );
}
