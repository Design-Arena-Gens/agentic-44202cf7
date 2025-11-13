"use client";

import { BookOpen, FileText, Camera, List, Mic, Image, Video, Hash } from "lucide-react";

interface FormatSelectorProps {
  selectedFormats: string[];
  onFormatChange: (formats: string[]) => void;
}

const formats = [
  { id: "story", name: "Story Ideas", icon: BookOpen, description: "Title, logline, summary" },
  { id: "script", name: "Script Writing", icon: FileText, description: "Scenes, dialogues, actions" },
  { id: "visual", name: "Visual Planning", icon: Camera, description: "Storyboard descriptions" },
  { id: "shotlist", name: "Shot List", icon: List, description: "Shot breakdown" },
  { id: "voiceover", name: "Voiceover Text", icon: Mic, description: "Emotional narration" },
  { id: "poster", name: "Poster Prompts", icon: Image, description: "AI image prompts" },
  { id: "video", name: "AI Video Prompts", icon: Video, description: "Scene-by-scene prompts" },
  { id: "social", name: "Social Media", icon: Hash, description: "Titles, captions, tags" },
];

export default function FormatSelector({ selectedFormats, onFormatChange }: FormatSelectorProps) {
  const toggleFormat = (formatId: string) => {
    if (selectedFormats.includes(formatId)) {
      onFormatChange(selectedFormats.filter((f) => f !== formatId));
    } else {
      onFormatChange([...selectedFormats, formatId]);
    }
  };

  const selectAll = () => {
    onFormatChange(formats.map((f) => f.id));
  };

  const clearAll = () => {
    onFormatChange([]);
  };

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Select Formats</h2>
        <div className="flex gap-2">
          <button
            onClick={selectAll}
            className="text-sm px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
          >
            Select All
          </button>
          <button
            onClick={clearAll}
            className="text-sm px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {formats.map((format) => {
          const Icon = format.icon;
          const isSelected = selectedFormats.includes(format.id);

          return (
            <button
              key={format.id}
              onClick={() => toggleFormat(format.id)}
              className={`p-5 rounded-xl border-2 transition-all text-left ${
                isSelected
                  ? "border-purple-500 bg-purple-500/20 scale-105"
                  : "border-slate-700 bg-slate-800/30 hover:border-slate-600"
              }`}
            >
              <Icon className={`w-8 h-8 mb-3 ${isSelected ? "text-purple-400" : "text-slate-400"}`} />
              <h3 className="font-semibold text-white mb-1">{format.name}</h3>
              <p className="text-sm text-slate-400">{format.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
