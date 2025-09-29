import { useEffect, useMemo } from 'react';
import { useBroadcastChannel } from 'react-broadcast-sync';
import { useTypingBroadcast } from "@/hooks/use-typing-broadcast.ts";
import { useCounterBroadcast } from "@/hooks/use-counter-broadcast.ts";
import { usePresenceBroadcast } from "@/hooks/use-presence-broadcast.ts";
import { useChatBroadcast } from "@/hooks/use-chat-broadcast.ts";

export interface User {
    id: string;
    name: string;
    avatar: string;
    lastActivity?: number;
}




export const useCollaborativeSession = ({ channelName = 'my-channel', user }: { channelName?: string; user: User }) => {
    const { id: userId } = user;

    const { postMessage, messages: broadcastMessages, clearReceivedMessages, error } = useBroadcastChannel(channelName, {
        keepLatestMessage: false,
        namespace: 'demo-app',
    });


    const { counter, increment, decrement, setCounter } = useCounterBroadcast();
    const { typingUsers, markTyping } = useTypingBroadcast(channelName);
    const { users, setUsers } = usePresenceBroadcast(user);
    const { messages, sendMessage, setMessages, deleteMessage } = useChatBroadcast(user, channelName);

    useEffect(() => {
        postMessage('state-request', user);
    }, []);


    useEffect(() => {
        broadcastMessages.forEach(msg => {
            if (msg.type === 'state-request') {
                postMessage('state-response', {
                    messages,
                    counter,
                    users,
                    user,
                    to: msg.message.id,
                });
            }
            if (msg.type === 'state-response' && msg.message.to === userId) {

                // Merge messages
                const allMessages = [...messages, ...msg.message.messages];
                const dedupedMessages = Array.from(new Map(allMessages.map(m => [m.id, m])).values());
                setMessages(dedupedMessages.sort((a, b) => a.timestamp - b.timestamp));

                // Merge users
                const allUsers = [...users, ...msg.message.users];
                setUsers(Array.from(new Map(allUsers.map(u => [u.id, u])).values()));

                // Counter sync
                setCounter(msg.message.counter);
            }

            clearReceivedMessages({ ids: [msg.id] });
        });
    }, [broadcastMessages]);

    const enrichedUsers = useMemo(() => users.map(u => ({ ...u, isTyping: typingUsers[u.id] })), [users, typingUsers]);

    return {
        user,
        users: enrichedUsers,
        messages,
        sendMessage,
        deleteMessage,
        markTyping,
        counter,
        increment,
        decrement,
        error,
    };
};



