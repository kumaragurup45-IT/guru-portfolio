import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Loader2, MessageCircle, Send, Sparkles, X } from 'lucide-react';

type ChatMessage = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
};

const portfolioContext = `
You are a helpful AI assistant for Kumaraguru P's portfolio website.
Answer clearly and briefly. Help visitors understand Kumaraguru's skills, projects, contact details, and general doubts.
Known profile details:
- Name: Kumaraguru P
- Location: Tamil Nadu, India
- Email: kumaragurup45@gmail.com
- Phone: +91 91 5012 8767
- Focus: AI enthusiast and developer
- Project examples include Dermascan AI, DermaCheck, QR Scam Detect, TumourTracker AI, ScholarAxis, and Yogshala.
- Social links include GitHub, LinkedIn, and Twitter/X on the portfolio contact section.
If a visitor asks about hiring, collaboration, internship, or project work, guide them to the contact section.
`;

const fallbackAnswers = [
  {
    keywords: ['contact', 'email', 'phone', 'call', 'reach'],
    answer:
      'You can contact Kumaraguru through the Contact section. Email: kumaragurup45@gmail.com. Phone: +91 91 5012 8767.',
  },
  {
    keywords: ['project', 'work', 'portfolio'],
    answer:
      'This portfolio includes AI and developer projects such as Dermascan AI, DermaCheck, QR Scam Detect, TumourTracker AI, ScholarAxis, and Yogshala. Open the Projects section to view them.',
  },
  {
    keywords: ['skill', 'technology', 'tech', 'developer'],
    answer:
      'Kumaraguru focuses on AI, web development, and practical software projects. The Skills section shows the main tools and technologies.',
  },
  {
    keywords: ['hire', 'collaboration', 'internship', 'job', 'freelance'],
    answer:
      'For hiring, collaboration, internship, or freelance work, use the Contact section and share the project details in the message form.',
  },
];

const getFallbackAnswer = (question: string) => {
  const normalizedQuestion = question.toLowerCase();
  const match = fallbackAnswers.find(({ keywords }) =>
    keywords.some((keyword) => normalizedQuestion.includes(keyword))
  );

  if (match) return match.answer;

  return 'I can help with doubts about this portfolio, projects, skills, and contact details. For full AI answers to any topic, add a Gemini key as VITE_GEMINI_API_KEY in the project environment.';
};

export const AiChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      text: 'Hi, I am the portfolio assistant. Ask me about projects, skills, contact details, or any doubt.',
    },
  ]);
  const nextId = useRef(2);
  const aiRef = useRef<any>(null);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  const canUseAi = useMemo(() => Boolean(apiKey), [apiKey]);

  const handleSend = async () => {
    const question = input.trim();
    if (!question || isThinking) return;

    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: 'user',
      text: question,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInput('');
    setIsThinking(true);

    try {
      let answer = getFallbackAnswer(question);

      if (canUseAi) {
        if (!aiRef.current && apiKey) {
          const { GoogleGenAI } = await import('@google/genai');
          aiRef.current = new GoogleGenAI({ apiKey });
        }

        const recentMessages = [...messages, userMessage]
          .slice(-8)
          .map((message) => `${message.role === 'user' ? 'Visitor' : 'Assistant'}: ${message.text}`)
          .join('\n');

        const response = await aiRef.current.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `${portfolioContext}\nConversation:\n${recentMessages}\nAssistant:`,
        });

        answer = response.text?.trim() || answer;
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: nextId.current++,
          role: 'assistant',
          text: answer,
        },
      ]);
    } catch {
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: nextId.current++,
          role: 'assistant',
          text: 'I could not connect to the AI service right now. You can still ask about portfolio projects, skills, and contact details.',
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-4 flex h-[520px] w-[min(370px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-primary/25 bg-bg-darker/92 shadow-[0_22px_80px_rgba(0,0,0,0.5),0_0_34px_rgba(0,255,200,0.14)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.055] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-bg-dark shadow-[0_0_22px_rgba(0,255,200,0.45)]">
                  <Bot size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">AI Doubt Helper</p>
                  <p className="text-xs text-white/45">Ask anything</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close AI chat"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[84%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      message.role === 'user'
                        ? 'bg-primary text-bg-dark'
                        : 'border border-white/10 bg-white/[0.07] text-white/82'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-white/70">
                    <Loader2 size={15} className="animate-spin text-primary" />
                    Thinking
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="flex items-end gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-2 focus-within:border-primary/50">
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault();
                      handleSend();
                    }
                  }}
                  rows={1}
                  placeholder="Type your doubt..."
                  className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-white/35"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!input.trim() || isThinking}
                  className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-bg-dark transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
                  aria-label="Send message"
                >
                  <Send size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((currentState) => !currentState)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-bg-dark shadow-[0_0_28px_rgba(0,255,200,0.45)]"
        aria-label="Open AI chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        <Sparkles className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-bg-dark p-1 text-primary" />
      </motion.button>
    </div>
  );
};
