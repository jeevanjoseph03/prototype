"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, Check, Database, FileSearch } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "agent";
  content: string | React.ReactNode;
  timestamp: Date;
}

interface AgentChatProps {
  onStageChange: (stage: "drafting" | "review" | "final") => void;
  onUpdateContent: (sections: string[]) => void;
}

export default function AgentChat({ onStageChange, onUpdateContent }: AgentChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "agent",
      content: "Hi! I'm the Northstar Sales Agent. I see you just finished the meeting with **Acme Corp**. I've analyzed the transcript. Would you like to draft a proposal?",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loadingStep]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    // Simulate Agent Logic
    setTimeout(async () => {
        // Step 1: Analyze
        setLoadingStep("Analyzing Meeting Transcript...");
        await new Promise(r => setTimeout(r, 1500));
        
        // Step 2: RAG
        setLoadingStep("Retrieving 'Enterprise SaaS Template' from Graph...");
        await new Promise(r => setTimeout(r, 1500));

        // Step 3: CRM
        setLoadingStep("Fetching Acme Corp pricing from Salesforce...");
        await new Promise(r => setTimeout(r, 1500));
        
        // Draft Document
        onStageChange("drafting");
        setLoadingStep("Drafting content in Word...");
        
        onUpdateContent([
            "<h2 class='text-2xl font-bold mb-2'>Executive Summary</h2><p>Based on our discussion, Acme Corp is looking to reduce operational overhead by 20%. Northstar's AI platform specifically addresses the latency issues mentioned by your CTO.</p>",
            "<h2 class='text-2xl font-bold mb-2 mt-4'>Proposed Solution</h2><ul class='list-disc pl-5 mt-2'><li>Module A: Enterprise Analytics</li><li>Module B: Real-time Forecasting</li></ul>",
            "<h2 class='text-2xl font-bold mb-2 mt-4'>Investment Options</h2><div class='bg-blue-50 p-4 rounded mt-2 border border-blue-100'><p class='font-bold'>Option 1: Strategic Partner</p><p class='text-2xl text-blue-700 font-bold'>$120,000 / yr</p><p class='text-sm text-gray-500'>Includes 15% discount approved for Q1.</p></div>"
        ]);

        await new Promise(r => setTimeout(r, 1000));
        onStageChange("review");
        
        const agentResponse: Message = {
            id: (Date.now() + 1).toString(),
            role: "agent",
            content: (
                <div className="space-y-2">
                    <p>I've drafted the proposal based on the <strong>Acme Corp</strong> meeting.</p>
                    <div className="bg-green-50 p-3 rounded-md border border-green-200 text-sm">
                        <div className="flex items-center gap-2 text-green-700 font-semibold mb-1">
                            <Check size={16} /> Data Sources Used
                        </div>
                        <ul className="space-y-1 text-gray-700">
                            <li className="flex items-center gap-2"><FileSearch size={14}/> Transcript: "Budget concerns"</li>
                            <li className="flex items-center gap-2"><Database size={14}/> Salesforce: "Enterprise Price Book"</li>
                        </ul>
                    </div>
                </div>
            ),
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, agentResponse]);
        setIsThinking(false);
        setLoadingStep(null);
    }, 500);
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-4 border-b border-gray-200 flex items-center gap-3 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white">
            <Sparkles size={16} />
        </div>
        <div>
            <h2 className="font-semibold text-gray-800">Northstar Sales Agent</h2>
            <p className="text-xs text-gray-500">Connected to M365 Graph</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
            <motion.div 
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
                <div className={`max-w-[85%] rounded-2xl p-4 ${
                    m.role === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                    {m.role === 'agent' && (
                         <div className="flex items-center gap-2 mb-2 opacity-50 text-xs font-semibold uppercase tracking-wider">
                            <Bot size={12} /> Copilot
                        </div>
                    )}
                    <div className="text-sm leading-relaxed">{m.content}</div>
                </div>
            </motion.div>
        ))}

        {loadingStep && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 text-gray-400 text-sm p-2"
            >
                <Loader2 className="animate-spin" size={16} />
                <span>{loadingStep}</span>
            </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="relative">
            <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Copilot to draft a proposal..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 placeholder-gray-400"
                disabled={isThinking}
            />
            <button 
                onClick={handleSend}
                disabled={!input.trim() || isThinking}
                className="absolute right-2 top-2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
                <Send size={18} />
            </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">
            AI-generated content may be incorrect.
        </p>
      </div>
    </div>
  );
}

function Loader2({ className, size }: { className?: string, size?: number }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
    )
}
