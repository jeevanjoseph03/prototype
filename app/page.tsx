"use client";

import { useState } from "react";
import AgentChat from "./components/AgentChat";
import DocumentPreview from "./components/DocumentPreview";

export default function Home() {
  const [stage, setStage] = useState<"idle" | "drafting" | "review" | "final">("idle");
  const [docContent, setDocContent] = useState<{ title: string; sections: string[] }>({
    title: "",
    sections: []
  });

  const handleUpdateContent = (sections: string[]) => {
    setDocContent({
        title: "Strategic Proposal",
        sections: sections
    });
  };

  return (
    <main className="flex h-screen w-full bg-[#f0f0f0] overflow-hidden">
      {/* Sidebar - Copilot Agent */}
      <div className="w-[450px] flex-shrink-0 shadow-xl z-10 h-full border-r border-gray-300">
        <AgentChat 
            onStageChange={setStage} 
            onUpdateContent={handleUpdateContent}
        />
      </div>

      {/* Main Content - Document Canvas */}
      <div className="flex-1 p-6 h-full overflow-hidden flex flex-col">
        <DocumentPreview stage={stage} content={docContent} />
      </div>
    </main>
  );
}
