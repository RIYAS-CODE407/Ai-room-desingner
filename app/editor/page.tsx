'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ImageUpload from '@/components/ImageUpload';
import StyleSelector from '@/components/StyleSelector';
import BeforeAfter from '@/components/BeforeAfter';
import ColorPalette from '@/components/ColorPalette';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { generateDesign } from '@/lib/ai-service';

export default function EditorPage() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('modern');
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!originalImage) return;

    setIsGenerating(true);
    try {
      const result = await generateDesign(originalImage, selectedStyle, selectedColors);
      setGeneratedImage(result.imageUrl);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setSelectedColors([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
              Design Studio
            </h1>
            <p className="text-lg text-slate-600">
              Upload your room and let AI transform it
            </p>
          </div>

          {!originalImage ? (
            <div className="max-w-2xl mx-auto">
              <ImageUpload onImageSelect={setOriginalImage} />
            </div>
          ) : (
            <div className="space-y-8">
              {!generatedImage ? (
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                      <h2 className="text-xl font-semibold text-slate-900 mb-4">
                        Your Room
                      </h2>
                      <div className="aspect-video rounded-xl overflow-hidden bg-slate-100">
                        <img
                          src={originalImage}
                          alt="Original room"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <Button
                        variant="outline"
                        className="w-full mt-4"
                        onClick={handleReset}
                      >
                        Upload Different Image
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <StyleSelector
                      selectedStyle={selectedStyle}
                      onStyleSelect={setSelectedStyle}
                    />

                    <ColorPalette
                      selectedColors={selectedColors}
                      onColorsChange={setSelectedColors}
                    />

                    <Button
                      size="lg"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                      onClick={handleGenerate}
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Generating Design...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5 mr-2" />
                          Generate Design
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <BeforeAfter
                    beforeImage={originalImage}
                    afterImage={generatedImage}
                  />

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      size="lg"
                      variant="outline"
                      className="px-8 py-6 text-lg rounded-xl"
                      onClick={() => setGeneratedImage(null)}
                    >
                      Try Different Style
                    </Button>

                    <Button
                      size="lg"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-xl"
                      onClick={handleGenerate}
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Regenerating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5 mr-2" />
                          Regenerate
                        </>
                      )}
                    </Button>

                    <Button
                      size="lg"
                      className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 text-lg rounded-xl"
                      onClick={handleReset}
                    >
                      New Project
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
