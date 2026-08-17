import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  X, 
  Trash2, 
  Trophy, 
  Flame, 
  Bot, 
  User, 
  RotateCcw, 
  ChevronRight,
  Maximize2,
  Minimize2,
  Ticket,
  HelpCircle
} from 'lucide-react';
import { ChatMessage, MajorSportsEvent } from '../types/sports';
import { QUICK_AI_PROMPTS } from '../data/sportsEvents';

interface GeminiSportsChatProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
  activeEventContext?: MajorSportsEvent | null;
  onSelectEventById?: (id: string) => void;
}

export const GeminiSportsChat: React.FC<GeminiSportsChatProps> = ({
  isOpen,
  onClose,
  initialQuery,
  activeEventContext,
  onSelectEventById
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'model',
      content: `Namaste! I am **BharatSports AI**, your expert guide to all major sports events happening in India and global mega games like the Olympics, Commonwealth Games, Asian Games, and ICC Cricket World Cups.\n\nAsk me about:\n- 🇮🇳 **Centenary Commonwealth Games 2030** in Ahmedabad (India as Host)\n- 🔥 **India's 2036 Olympic Bid** in Ahmedabad & Gujarat\n- 🏏 **ICC Men's T20 World Cup 2026** hosted in India & Sri Lanka\n- 🏑 **FIH Hockey Pro League** in Bhubaneswar & Rourkela\n- 🇯🇵 **2026 Asian Games** in Aichi-Nagoya & LA28 Olympics\n- 🎟️ Stadium venues, ticketing portals, and broadcast schedules!`,
      timestamp: 'Just now',
      suggestedFollowUps: [
        'Tell me about the 2030 Commonwealth Games in Ahmedabad',
        'What is India\'s plan for the 2036 Olympics?',
        'When is the next T20 World Cup in India?'
      ]
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeRole, setActiveRole] = useState<'olympics' | 'cricket' | 'tickets'>('olympics');
  const [isExpanded, setIsExpanded] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle incoming initial query if provided
  useEffect(() => {
    if (initialQuery && isOpen) {
      handleSendMessage(initialQuery);
    }
  }, [initialQuery, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery.trim();
    if (!textToSend || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update state with user message
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputQuery('');
    setIsLoading(true);

    try {
      // Call server endpoint with multi-turn message history
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({
            role: m.role,
            content: m.content
          })),
          currentEventContext: activeEventContext ? {
            title: activeEventContext.title,
            hostCity: activeEventContext.hostCity,
            venue: activeEventContext.venueName,
            startDate: activeEventContext.startDate,
            endDate: activeEventContext.endDate,
            highlights: activeEventContext.highlights,
            contenders: activeEventContext.keyIndianStars?.map(s => `${s.name} (${s.sport})`)
          } : null,
          rolePreference: activeRole
        })
      });

      const data = await response.json();

      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'model',
        content: data.reply || 'I processed your query. What else would you like to know regarding Indian and global sports?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowUps: [
          'Who are India\'s top medal prospects?',
          'Which TV channels will broadcast this?',
          'Where is the stadium located?'
        ]
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        content: `I encountered a momentary connection issue. You can explore the event cards and timeline while I reconnect!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'welcome-fresh',
        role: 'model',
        content: 'Conversation history cleared. Ask me any question about major sports events in India, the 2036 Olympic bid, Asian Games, or ticket bookings!',
        timestamp: 'Just now',
        suggestedFollowUps: QUICK_AI_PROMPTS.slice(0, 3)
      }
    ]);
  };

  if (!isOpen) return null;

  // Simple Markdown Formatter Helper
  const formatMarkdownText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Bold rendering
      let formatted = line;
      const boldParts = formatted.split(/(\*\*.*?\*\*)/g);
      
      return (
        <div key={idx} className={`${line.startsWith('- ') ? 'ml-3 list-disc' : 'min-h-[1.2em]'}`}>
          {boldParts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={pIdx} className="text-amber-300 font-bold">{part.slice(2, -2)}</strong>;
            }
            return <span key={pIdx}>{part}</span>;
          })}
        </div>
      );
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-sm animate-fadeIn">
      <div 
        className={`relative bg-black border border-white/20 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isExpanded 
            ? 'w-full max-w-5xl h-[95vh]' 
            : 'w-full max-w-2xl h-[85vh]'
        }`}
        id="gemini-sports-chat-modal"
      >
        {/* Chat Header */}
        <div className="p-4 sm:p-5 bg-black border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-black fill-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base uppercase tracking-tight text-white">BHARATSPORTS AI</h3>
                <span className="text-[10px] bg-orange-500/10 text-orange-400 border border-orange-500/30 px-2 py-0.5 font-mono font-bold uppercase">
                  GEMINI 3.7 FLASH
                </span>
              </div>
              <p className="text-[11px] text-white/50 font-medium">
                Multi-Turn Intelligence on India's Major Sports Events & 2036 Olympic Bid
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Clear chat */}
            <button
              onClick={handleClearHistory}
              title="Clear conversation history"
              className="p-2 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Expand / Minimize */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? 'Restore Size' : 'Expand Fullscreen'}
              className="p-2 text-white/50 hover:text-white hover:bg-white/10 transition-colors hidden sm:block"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Persona / Role Selector Chips */}
        <div className="bg-black px-4 py-2 border-b border-white/10 flex items-center gap-2 overflow-x-auto text-xs shrink-0">
          <span className="text-white/40 text-[10px] font-black uppercase tracking-widest shrink-0">
            ROLE:
          </span>
          <button
            onClick={() => setActiveRole('olympics')}
            className={`px-3 py-1 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap ${
              activeRole === 'olympics'
                ? 'bg-orange-500 text-black'
                : 'bg-white/[0.04] text-white/70 hover:text-white border border-white/15'
            }`}
          >
            🔥 OLYMPICS & 2036 BID
          </button>
          <button
            onClick={() => setActiveRole('cricket')}
            className={`px-3 py-1 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap ${
              activeRole === 'cricket'
                ? 'bg-orange-500 text-black'
                : 'bg-white/[0.04] text-white/70 hover:text-white border border-white/15'
            }`}
          >
            🏏 T20 WORLD CUP
          </button>
          <button
            onClick={() => setActiveRole('tickets')}
            className={`px-3 py-1 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap ${
              activeRole === 'tickets'
                ? 'bg-orange-500 text-black'
                : 'bg-white/[0.04] text-white/70 hover:text-white border border-white/15'
            }`}
          >
            🎟️ VENUES & TICKETS
          </button>
        </div>

        {/* Active Event Context Pill (if triggered from an event) */}
        {activeEventContext && (
          <div className="bg-orange-500/10 border-b border-orange-500/20 px-4 py-1.5 text-xs text-orange-400 font-bold uppercase tracking-wider flex items-center justify-between shrink-0">
            <span className="truncate">
              🎯 CONTEXT: <strong>{activeEventContext.title}</strong> ({activeEventContext.hostCity})
            </span>
          </div>
        )}

        {/* Scrollable Message Thread */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 text-xs sm:text-sm bg-black">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'model' && (
                <div className="w-8 h-8 bg-orange-500 shrink-0 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-black" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] p-4 space-y-2.5 ${
                  msg.role === 'user'
                    ? 'bg-white text-black font-bold ml-8 border border-white'
                    : 'bg-black text-white/90 border border-white/15'
                }`}
              >
                <div className="leading-relaxed whitespace-pre-wrap font-medium">
                  {formatMarkdownText(msg.content)}
                </div>

                <div className={`flex items-center justify-between pt-1 text-[10px] font-mono ${msg.role === 'user' ? 'text-black/60' : 'text-white/40'}`}>
                  <span className="uppercase font-bold">{msg.role === 'user' ? 'YOU' : 'BHARATSPORTS AI'}</span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Suggested follow-up prompt chips */}
                {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                  <div className="pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5 mt-2">
                    {msg.suggestedFollowUps.map((prompt, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => handleSendMessage(prompt)}
                        className="text-[11px] font-black uppercase tracking-wider bg-white/[0.04] hover:bg-white/10 text-orange-400 border border-white/15 px-2.5 py-1 transition-colors text-left"
                      >
                        ⚡ {prompt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 bg-white/10 border border-white/20 shrink-0 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-3 justify-start items-center text-orange-400 text-xs">
              <div className="w-8 h-8 bg-black border border-orange-500/40 shrink-0 flex items-center justify-center">
                <Sparkles className="w-4 h-4 animate-spin text-orange-500" />
              </div>
              <div className="bg-black border border-white/15 px-4 py-3 text-white/70 flex items-center gap-2 font-mono text-xs">
                <span className="inline-block w-2 h-2 bg-orange-500 animate-pulse"></span>
                <span>BHARATSPORTS AI IS RETRIEVING EVENT ANALYTICS...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-4 py-2.5 bg-black border-t border-white/10 overflow-x-auto flex gap-2 shrink-0">
          {QUICK_AI_PROMPTS.slice(0, 4).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="text-[10px] font-black uppercase tracking-wider bg-white/[0.04] hover:bg-white/10 text-white/80 hover:text-white border border-white/15 px-3 py-1.5 whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-black border-t border-white/10 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="ASK ABOUT 2036 OLYMPICS, T20 WORLD CUP, FIXTURES, TICKETS..."
              className="flex-1 bg-white/[0.04] text-white placeholder-white/40 text-xs sm:text-sm px-4 py-2.5 border border-white/20 focus:border-orange-500 focus:outline-none transition-all font-medium"
              id="ai-chat-input"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isLoading}
              className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase text-xs tracking-wider disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
              id="ai-chat-submit-btn"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">SEND</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
