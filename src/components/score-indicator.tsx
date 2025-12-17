import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

interface ScoreIndicatorProps {
  score: number;
  maxScore?: number;
}

export default function ScoreIndicator({ score, maxScore = 100 }: ScoreIndicatorProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const percentage = (score / maxScore) * 100;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  const getScoreColor = () => {
    if (percentage >= 70) return "text-green-500";
    if (percentage >= 40) return "text-yellow-500";
    return "text-red-500";
  };

  const getGlowColor = () => {
    if (percentage >= 70) return "shadow-green-200";
    if (percentage >= 40) return "shadow-yellow-200";
    return "shadow-red-200";
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Circular Progress */}
      <div className={`relative w-40 h-40 rounded-full bg-white shadow-xl ${getGlowColor()}`}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#f3f4f6"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.827} 282.7`}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#fb7185" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Score Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold ${getScoreColor()} transition-colors duration-500`}>
            {animatedScore}
          </span>
          <span className="text-sm text-gray-500 font-medium">Skin Score</span>
        </div>
      </div>

      {/* Score Label */}
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-800">
          {percentage >= 70 ? "Great Choice!" : percentage >= 40 ? "Moderate Impact" : "Consider Alternatives"}
        </p>
        <p className="text-sm text-gray-600">
          {percentage >= 70 ? "This meal supports healthy skin" : percentage >= 40 ? "Some ingredients may affect your skin" : "This meal may impact your skin negatively"}
        </p>
      </div>
    </div>
  );
}
