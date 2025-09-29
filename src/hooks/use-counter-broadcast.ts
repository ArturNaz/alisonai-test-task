import { useBroadcastChannel } from "react-broadcast-sync";
import { useEffect, useState, useCallback } from "react";
import type { User } from "@/hooks/use-collaborative-session.ts";

type CounterState = {
    value: number;
    user: User["id"] | null;
    timestamp: number;
};

export const useCounterBroadcast = () => {
    const { messages, postMessage } = useBroadcastChannel("counter", {
        keepLatestMessage: true,
        namespace: "demo-app",
    });

    const [counter, setCounterState] = useState<CounterState>({
        value: 0,
        user: null,
        timestamp: 0,
    });


    useEffect(() => {
        const lastMessage = messages.at(-1);
        if (!lastMessage?.message) return;

        const { value, user, timestamp } = lastMessage.message;

        setCounterState((prev) => {
            if (timestamp <= prev.timestamp) return prev;
            return { value, user, timestamp };
        });
    }, [messages]);

    const updateCounter = useCallback(
        (userId: User["id"], newValue: number) => {
            const now = Date.now();
            setCounterState({ value: newValue, user: userId, timestamp: now });
            postMessage("counter", { value: newValue, user: userId, timestamp: now });
        },
        [postMessage]
    );

    const increment = useCallback(
        (userId: User["id"]) => updateCounter(userId, counter.value + 1),
        [counter.value, updateCounter]
    );

    const decrement = useCallback(
        (userId: User["id"]) => updateCounter(userId, counter.value - 1),
        [counter.value, updateCounter]
    );

    const setCounter = useCallback(
        (newCounter: CounterState) => {
            setCounterState(newCounter);
            postMessage("counter", newCounter);
        },
        [postMessage]
    );

    return {
        counter,
        setCounter,
        increment,
        decrement,
    };
};
