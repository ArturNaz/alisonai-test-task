import {useBroadcastChannel} from "react-broadcast-sync";
import {useEffect, useState} from "react";
import type {User} from "@/hooks/use-collaborative-session.ts";

export const usePresenceBroadcast = (user: User) => {
    const { messages, postMessage } = useBroadcastChannel("presence", {
        keepLatestMessage: true,
        namespace: "demo-app",
    });
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        postMessage('user-join', { ...user, lastActivity: Date.now() });

        const interval = setInterval(() => {
            postMessage('user-join', { ...user, lastActivity: Date.now() });
        }, 5000);

        const sendLeave = () => {
            postMessage('user-leave', { ...user, lastActivity: Date.now() });
        };

        window.addEventListener('beforeunload', sendLeave);

        return () => {
            clearInterval(interval);
            sendLeave();
            window.removeEventListener('beforeunload', sendLeave);
        };
    }, []);


    useEffect(() => {

        const lastMessage = messages.at(-1);
        if (!lastMessage?.message) return;

        const { type, message: payload } = lastMessage;

        if (type === 'user-join') {
            setUsers(prev => {
                const exists = prev.find(u => u.id === payload.id);
                return exists ? prev.map(u => (u.id === payload.id ? { ...u, lastActivity: payload.lastActivity } : u))
                    : [...prev, payload];
            });
        }
        if (type === 'user-leave') {
            setUsers(prev => prev.filter(u => u.id !== payload.id));
        }
    }, [messages]);

    return { users, setUsers };
};
