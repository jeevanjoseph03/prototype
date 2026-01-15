"use client";

import { motion } from "framer-motion";
import { FileText, CheckCircle, Loader2 } from "lucide-react";

interface DocumentPreviewProps {
  stage: "idle" | "drafting" | "review" | "final";
  content: {
    title: string;
    sections: string[];
  };
}

export default function DocumentPreview({ stage, content }: DocumentPreviewProps) {
  return (
    <div className="h-full bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
      {/* Ribbon */}
      <div className="bg-[#f3f2f1] border-b border-gray-200 p-2 flex items-center space-x-4">
        <div className="flex items-center space-x-2 px-3 py-1 bg-white rounded shadow-sm">
            <span className="text-blue-700 font-bold">Word</span>
        </div>
        <div className="flex space-x-4 text-sm text-gray-600">
            <span>Home</span>
            <span>Insert</span>
            <span className="font-semibold text-blue-600 border-b-2 border-blue-600">Copilot</span>
            <span>Layout</span>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 p-12 overflow-y-auto bg-gray-50">
        <motion.div 
            className="max-w-3xl mx-auto bg-white min-h-[800px] shadow-lg p-12 text-gray-800"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            {stage === "idle" && (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 pt-40">
                    <FileText size={64} />
                    <p className="text-lg">Ready to draft proposal...</p>
                </div>
            )}

            {stage !== "idle" && (
                <div className="space-y-6">
                    {/* Header */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b-2 border-blue-900 pb-4 mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Strategic Partnership Proposal</h1>
                        <p className="text-xl text-gray-600">Prepared for: Acme Corp</p>
                        <p className="text-sm text-gray-400 mt-2">January 15, 2026</p>
                    </motion.div>

                    {/* Content Streaming */}
                    {content.sections.map((section, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.5 }}
                            className="bg-gray-50/50 p-4 rounded-lg border border-transparent hover:border-blue-100 transition-colors"
                        >
                            <div dangerouslySetInnerHTML={{ __html: section }} />
                        </motion.div>
                    ))}

                    {stage === "drafting" && (
                        <div className="flex items-center space-x-2 text-blue-600 animate-pulse mt-4">
                            <Loader2 className="animate-spin" size={20} />
                            <span>Copilot is drafting...</span>
                        </div>
                    )}
                </div>
            )}
        </motion.div>
      </div>
    </div>
  );
}
