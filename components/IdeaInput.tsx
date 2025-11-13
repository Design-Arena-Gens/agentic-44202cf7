"use client";

import { Lightbulb } from "lucide-react";

interface IdeaInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function IdeaInput({ value, onChange }: IdeaInputProps) {
  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex items-center gap-3 mb-4">
        <Lightbulb className="w-6 h-6 text-yellow-400" />
        <h2 className="text-2xl font-bold text-white">Your Movie Idea</h2>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe your movie idea... (e.g., 'A lone astronaut discovers an ancient civilization on Mars' or 'Two strangers meet on a train and realize they're from parallel universes')"
        className="w-full h-40 bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
      />
      <p className="text-sm text-slate-400 mt-2">
        Be as detailed or brief as you like. The AI will expand on your concept.
      </p>
    </div>
  );
}
