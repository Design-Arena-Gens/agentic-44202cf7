"use client";

import { Copy, Download } from "lucide-react";
import { useState } from "react";

interface ContentOutputProps {
  content: any;
  idea: string;
}

export default function ContentOutput({ content, idea }: ContentOutputProps) {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const downloadAll = () => {
    const allContent = Object.entries(content)
      .map(([key, value]) => {
        return `=== ${key.toUpperCase().replace(/_/g, " ")} ===\n\n${
          typeof value === "string" ? value : JSON.stringify(value, null, 2)
        }\n\n`;
      })
      .join("\n");

    const blob = new Blob([allContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cinematic-content-${Date.now()}.txt`;
    a.click();
  };

  const renderSection = (title: string, key: string, data: any) => {
    if (!data) return null;

    const contentText = typeof data === "string" ? data : JSON.stringify(data, null, 2);

    return (
      <div className="glass rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-purple-400">{title}</h3>
          <button
            onClick={() => copyToClipboard(contentText, key)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-sm"
          >
            <Copy className="w-4 h-4" />
            {copiedSection === key ? "Copied!" : "Copy"}
          </button>
        </div>
        <div className="prose prose-invert max-w-none">
          <pre className="whitespace-pre-wrap text-slate-200 font-sans bg-slate-900/50 p-4 rounded-lg">
            {contentText}
          </pre>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between glass rounded-xl p-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Generated Content</h2>
          <p className="text-slate-400">Based on: "{idea}"</p>
        </div>
        <button
          onClick={downloadAll}
          className="flex items-center gap-2 px-6 py-3 cinematic-gradient rounded-lg transition-transform hover:scale-105 font-semibold"
        >
          <Download className="w-5 h-5" />
          Download All
        </button>
      </div>

      {content.story && renderSection("Story Ideas", "story", content.story)}
      {content.script && renderSection("Script Writing", "script", content.script)}
      {content.visual && renderSection("Visual Planning", "visual", content.visual)}
      {content.shotlist && renderSection("Shot List", "shotlist", content.shotlist)}
      {content.voiceover && renderSection("Voiceover Text", "voiceover", content.voiceover)}
      {content.poster && renderSection("Poster/Thumbnail Prompts", "poster", content.poster)}
      {content.video && renderSection("AI Video Prompts", "video", content.video)}
      {content.social && renderSection("Social Media Content", "social", content.social)}
    </div>
  );
}
