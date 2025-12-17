import { useState } from "react";
import LandingScreen from "./landing-screen";
import CameraScreen from "./camera-screen";
import LoadingScreen from "./loading-screen";
import ResultsScreen from "./results-screen";
import { EffectCardData } from "./effect-card";
import { SwapSuggestionData } from "./swap-suggestion";

type Screen = "landing" | "camera" | "loading" | "results";

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [capturedImage, setCapturedImage] = useState<string>("");

  // Mock data for demonstration
  const mockEffects: EffectCardData[] = [
    {
      id: "1",
      icon: "💧",
      name: "Hydration",
      severity: "positive",
      shortDescription: "High water content supports skin moisture",
      detailedExplanation:
        "The vegetables and fruits in this meal contain significant water content, which helps maintain skin hydration from within. Proper hydration is essential for maintaining skin elasticity and preventing dryness.",
    },
    {
      id: "2",
      icon: "🔥",
      name: "Inflammation",
      severity: "neutral",
      shortDescription: "Moderate inflammatory ingredients detected",
      detailedExplanation:
        "Some ingredients may trigger mild inflammation in sensitive individuals. Consider monitoring how your skin responds over the next 24-48 hours, especially if you have acne-prone or sensitive skin.",
    },
    {
      id: "3",
      icon: "✨",
      name: "Antioxidants",
      severity: "positive",
      shortDescription: "Rich in skin-protecting antioxidants",
      detailedExplanation:
        "This meal contains vitamins C and E, which help protect your skin from free radical damage and support collagen production. These nutrients contribute to a healthy, glowing complexion.",
    },
    {
      id: "4",
      icon: "🛢️",
      name: "Oil Balance",
      severity: "negative",
      shortDescription: "High in oils that may increase sebum production",
      detailedExplanation:
        "The fried components and high-fat content may stimulate excess oil production, potentially leading to clogged pores and breakouts, especially for those with oily or combination skin types.",
    },
  ];

  const mockSuggestions: SwapSuggestionData[] = [
    {
      id: "1",
      currentFood: "Fried Chicken",
      suggestedFood: "Grilled Salmon",
      benefit: "Rich in omega-3s for reduced inflammation and improved skin barrier",
      imageUrl: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400&q=80",
    },
    {
      id: "2",
      currentFood: "White Rice",
      suggestedFood: "Quinoa",
      benefit: "Lower glycemic index helps prevent acne and inflammation",
      imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80",
    },
    {
      id: "3",
      currentFood: "Soda",
      suggestedFood: "Green Tea",
      benefit: "Antioxidants support collagen production and reduce aging",
      imageUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
    },
  ];

  const handleGetStarted = () => {
    setCurrentScreen("camera");
  };

  const handleCapture = (imageUrl: string) => {
    setCapturedImage(imageUrl);
    setCurrentScreen("loading");
    
    // Simulate AI processing
    setTimeout(() => {
      setCurrentScreen("results");
    }, 2500);
  };

  const handleBack = () => {
    setCurrentScreen("landing");
  };

  const handleAnalyzeAnother = () => {
    setCapturedImage("");
    setCurrentScreen("camera");
  };

  return (
    <>
      {currentScreen === "landing" && (
        <LandingScreen onGetStarted={handleGetStarted} />
      )}
      {currentScreen === "camera" && (
        <CameraScreen onCapture={handleCapture} onBack={handleBack} />
      )}
      {currentScreen === "loading" && <LoadingScreen />}
      {currentScreen === "results" && (
        <ResultsScreen
          imageUrl={capturedImage}
          score={72}
          effects={mockEffects}
          suggestions={mockSuggestions}
          onBack={handleBack}
          onAnalyzeAnother={handleAnalyzeAnother}
        />
      )}
    </>
  );
}
