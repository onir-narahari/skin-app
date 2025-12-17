import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Camera, Upload, X, Check } from "lucide-react";

interface CameraScreenProps {
  onCapture: (imageUrl: string) => void;
  onBack: () => void;
}

export default function CameraScreen({ onCapture, onBack }: CameraScreenProps) {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirm = () => {
    if (capturedImage) {
      onCapture(capturedImage);
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-full bg-white/60 backdrop-blur-sm hover:bg-white/80"
        >
          <X className="w-5 h-5" />
        </Button>
        <h2 className="text-lg font-semibold text-gray-800">Capture Your Meal</h2>
        <div className="w-10" />
      </div>

      {/* Camera Viewfinder / Preview */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="relative w-full max-w-md aspect-square">
          {capturedImage ? (
            <img
              src={capturedImage}
              alt="Captured meal"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          ) : (
            <div className="w-full h-full bg-white/40 backdrop-blur-sm rounded-3xl border-2 border-dashed border-pink-300 flex flex-col items-center justify-center space-y-4">
              <Camera className="w-16 h-16 text-pink-400" />
              <p className="text-gray-600 text-center px-6">
                Position your meal in the frame
              </p>
              <div className="absolute inset-0 rounded-3xl border-4 border-pink-200/30 m-8" />
            </div>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-6 space-y-4">
        {capturedImage ? (
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={handleRetake}
              className="flex-1 h-14 rounded-full border-2 border-pink-300 hover:bg-pink-50"
            >
              Retake
            </Button>
            <Button
              size="lg"
              onClick={handleConfirm}
              className="flex-1 h-14 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 shadow-lg shadow-pink-200"
            >
              <Check className="w-5 h-5 mr-2" />
              Analyze
            </Button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 h-14 rounded-full border-2 border-pink-300 hover:bg-pink-50"
            >
              <Upload className="w-5 h-5 mr-2" />
              Upload
            </Button>
            <Button
              size="lg"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 h-14 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 shadow-lg shadow-pink-200"
            >
              <Camera className="w-5 h-5 mr-2" />
              Capture
            </Button>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
}
