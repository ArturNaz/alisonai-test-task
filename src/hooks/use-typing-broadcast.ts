import { useBroadcastChannel } from "react-broadcast-sync";
import {useCallback, useEffect, useMemo, useRef, useState} from "react";

import debounce from "lodash.debounce";
import throttle from "lodash.throttle";
export const useTypingBroadcast = (channelName = "my-channel") => {
    const { postMessage, messages, clearReceivedMessages } = useBroadcastChannel(
        channelName,
        {
            keepLatestMessage: true,
            registeredTypes: ["typing"],
            namespace: "demo-app",
        }
    );

    const [typingUsers, setTypingUsers] = useState<Record<string, boolean>>({});
    const typingTimeouts = useRef<Record<string, number>>({});

    useEffect(() => {
        const lastMessage = messages.at(-1);
        if (!lastMessage?.message) return;

        const { userId, isTyping } = lastMessage.message;

        setTypingUsers((prev) => {
            if (prev[userId] === isTyping) return prev;
            return { ...prev, [userId]: isTyping };
        });

        if (isTyping) {
            // reset auto-clear timer
            if (typingTimeouts.current[userId]) {
                clearTimeout(typingTimeouts.current[userId]);
            }
            typingTimeouts.current[userId] = setTimeout(() => {
                setTypingUsers((prev) => {
                    if (!prev[userId]) return prev;
                    return { ...prev, [userId]: false };
                });
            }, 3000);
        }

        clearReceivedMessages({ ids: [lastMessage.id] });
    }, [messages, clearReceivedMessages]);

    const handleTypingTrue = useMemo(() => throttle(
        (id: string) => postMessage("typing", { userId:id, isTyping:true }),
        1000,
        { trailing: false }
    ),[]);

    const handleTypingFalse = useMemo(() => debounce(
        (id: string) => postMessage("typing", { userId:id, isTyping:false }),
        2000
    ),[]);

    const markTyping = useCallback(
        (userId: string) => {
            handleTypingTrue(userId)
            handleTypingFalse(userId)
        },
        [postMessage]
    );

    return { typingUsers, markTyping };
};
