import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../../types';
import { sendMessageToGemini } from '../../services/geminiService';
import { Icons } from '../ui/Icons';

interface ChatWidgetProps {
    isOpen: boolean;
    setIsOpen: (v: boolean) => void;
    initialMessage?: string;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, setIsOpen, initialMessage }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: '0', role: 'model', text: 'Olá! I am Luna 🌙. How can I sweeten your day?', timestamp: new Date() }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const hasInitialized = useRef(false);

    useEffect(() => {
        if (initialMessage && !hasInitialized.current) {
            setIsOpen(true);
            handleSend(initialMessage);
            hasInitialized.current = true;
        }
    }, [initialMessage]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (textOverride?: string) => {
        const textToSend = textOverride || input;
        if (!textToSend.trim()) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: textToSend,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        if (!textOverride) setInput('');
        setIsTyping(true);

        const modelMsgId = (Date.now() + 1).toString();
        setMessages(prev => [...prev, { id: modelMsgId, role: 'model', text: '', timestamp: new Date(), isStreaming: true }]);

        let fullResponse = "";
        await sendMessageToGemini(userMsg.text, (chunk) => {
            fullResponse += chunk;
            setMessages(prev => prev.map(msg =>
                msg.id === modelMsgId
                    ? { ...msg, text: fullResponse }
                    : msg
            ));
        });

        setMessages(prev => prev.map(msg =>
            msg.id === modelMsgId
                ? { ...msg, isStreaming: false }
                : msg
        ));
        setIsTyping(false);
    };

    return (
        <>
            {/* Backdrop for mobile */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsOpen(false)} />
            )}

            <div className={`fixed z-50 transition-all duration-300 shadow-2xl
            ${isOpen
                    ? 'bottom-0 right-0 w-full h-[85vh] md:w-[400px] md:bottom-6 md:right-6 md:h-[600px] md:rounded-2xl rounded-t-2xl translate-y-0 opacity-100'
                    : 'bottom-6 right-6 w-0 h-0 opacity-0 translate-y-10 pointer-events-none'
                } bg-white flex flex-col overflow-hidden border border-gray-100 font-sans`}
            >
                {/* Header */}
                <div className="bg-dark-900 p-4 flex items-center justify-between text-white shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-gold-400 p-0.5 relative">
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop" alt="Luna" className="w-full h-full rounded-full object-cover" />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-dark-900 rounded-full"></div>
                        </div>
                        <div>
                            <h3 className="font-serif font-bold text-lg leading-tight">Luna</h3>
                            <p className="text-[10px] text-gold-400 uppercase tracking-widest">Cake Concierge</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white p-2">
                        <Icons.Close />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                ? 'bg-dark-800 text-white self-end rounded-br-none'
                                : 'bg-white text-dark-900 border border-gray-100 self-start rounded-bl-none'
                                }`}
                        >
                            {msg.text}
                            {msg.isStreaming && <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-gold-500 animate-pulse"></span>}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 bg-white border-t border-gray-100 shrink-0">
                    <div className="flex gap-2 items-center bg-gray-50 rounded-full px-2 py-2 border border-gray-200 focus-within:border-gold-400 focus-within:ring-1 focus-within:ring-gold-400/20 transition-all">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type a message..."
                            className="flex-1 bg-transparent text-dark-900 px-3 text-sm focus:outline-none"
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() || isTyping}
                            className="w-8 h-8 bg-gold-500 text-white rounded-full flex items-center justify-center hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Icons.Send />
                        </button>
                    </div>
                </div>
            </div>

            {/* Floating Trigger Button (only visible when chat is closed) */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 w-14 h-14 bg-dark-900 text-white rounded-full shadow-xl flex items-center justify-center z-40 hover:scale-105 transition-transform border border-gold-500/30"
                >
                    <Icons.MessageCircle />
                </button>
            )}
        </>
    );
};
