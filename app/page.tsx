"use client";

import { useState } from "react";
import { Film, Sparkles, ChevronDown } from "lucide-react";
import FormatSelector from "@/components/FormatSelector";
import IdeaInput from "@/components/IdeaInput";
import ContentOutput from "@/components/ContentOutput";
import { generateContent } from "@/lib/contentGenerator";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!idea.trim()) {
      alert("Please enter your movie idea first!");
      return;
    }

    if (selectedFormats.length === 0) {
      alert("Please select at least one format!");
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      const content = generateContent(idea, selectedFormats);
      setGeneratedContent(content);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Film className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Cinematic Creator
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Transform any idea into complete movie content. Stories, scripts, visuals, and everything you need for production.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Idea Input */}
          <IdeaInput value={idea} onChange={setIdea} />

          {/* Format Selection */}
          <FormatSelector
            selectedFormats={selectedFormats}
            onFormatChange={setSelectedFormats}
          />

          {/* Generate Button */}
          <div className="flex justify-center">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="cinematic-gradient text-white px-12 py-4 rounded-full font-semibold text-lg flex items-center gap-3 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed glow"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  Generate Content
                </>
              )}
            </button>
          </div>

          {/* Content Output */}
          {generatedContent && (
            <ContentOutput content={generatedContent} idea={idea} />
          )}
        </div>

        {/* Scroll Indicator */}
        {generatedContent && (
          <div className="flex justify-center mt-8 animate-bounce">
            <ChevronDown className="w-8 h-8 text-purple-400" />
          </div>
        )}
      </div>
    </main>
  );
}
