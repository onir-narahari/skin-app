import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface EffectCardData {
  id: string;
  icon: string;
  name: string;
  severity: "positive" | "neutral" | "negative";
  shortDescription: string;
  detailedExplanation: string;
}

interface EffectCardProps {
  effect: EffectCardData;
}

export default function EffectCard({ effect }: EffectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getSeverityColor = () => {
    switch (effect.severity) {
      case "positive":
        return "bg-green-100 text-green-700 border-green-200";
      case "neutral":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "negative":
        return "bg-red-100 text-red-700 border-red-200";
    }
  };

  const getSeverityLabel = () => {
    switch (effect.severity) {
      case "positive":
        return "Beneficial";
      case "neutral":
        return "Moderate";
      case "negative":
        return "Caution";
    }
  };

  return (
    <div
      className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer border border-pink-100"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          {/* Icon */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center text-2xl flex-shrink-0">
            {effect.icon}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-gray-800 text-lg">{effect.name}</h3>
              <Badge
                variant="outline"
                className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor()}`}
              >
                {getSeverityLabel()}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {effect.shortDescription}
            </p>
          </div>
        </div>

        {/* Expand Icon */}
        <div className="ml-2 flex-shrink-0">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-pink-100">
          <p className="text-sm text-gray-700 leading-relaxed">
            {effect.detailedExplanation}
          </p>
        </div>
      )}
    </div>
  );
}
