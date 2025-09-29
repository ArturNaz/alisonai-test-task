import {useBroadcastChannel} from "react-broadcast-sync";
import {useCallback, useEffect, useState} from "react";
import type { User } from "@/hooks/use-collaborative-session.ts";

export interface ChatMessage {
    id: string;
    userId: string;
    userName: string;
    content: string;
    timestamp: number;
    expiresAt?: number;
    deleted?: boolean
}
export const useChatBroadcast = (user: User, channelName = "chat") => {
    const { postMessage, messages: broadcastMessages, clearReceivedMessages } = useBroadcastChannel(channelName, {
        keepLatestMessage: false,
        namespace: "demo-app",
    });

    const [messages, setMessages] = useState<ChatMessage[]>([]);

    const sendMessage = useCallback((content: string, expiresInMs?: number) => {
        const msg: ChatMessage = {
            id: Math.random().toString(),
            userId: user.id,
            userName: user.name,
            content,
            timestamp: Date.now(),
            expiresAt: expiresInMs ? Date.now() + expiresInMs : undefined,
        };
        postMessage("chat", msg);
        setMessages(prev => [...prev, msg]);
    }, [postMessage, user]);

    const deleteMessage = useCallback((id:ChatMessage['id']) => {
        postMessage("chat:delete", { id });
        setMessages(prev =>
            prev.map(m => m.id === id ? { ...m, content:'this message was deleted', deleted: true } : m)
        );
    }, [postMessage]);

    useEffect(() => {
        broadcastMessages.forEach(msg => {
            if (msg.source === user.id) return; // ignore own messages
            if (msg.type === "chat") {
                setMessages(prev =>
                    prev.some(m => m.id === msg.message.id) ? prev : [...prev, msg.message]
                );
                clearReceivedMessages({ ids: [msg.id] });
            }
            if (msg.type === "chat:delete") {
                setMessages(prev =>
                    prev.map(m => m.id === msg.message.id ? { ...m, content:'this message was deleted', deleted: true } : m)
                );
            }
        });
    }, [broadcastMessages, user.id, clearReceivedMessages]);

    // Cleanup expired messages
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            setMessages(prev => prev.filter(m => !m.expiresAt || m.expiresAt > now));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return { messages, sendMessage, setMessages, deleteMessage };
};
