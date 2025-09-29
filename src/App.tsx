import React, {useEffect, useMemo, useRef, useState} from 'react'
import './App.css'
import {Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";
import {useSession} from "@/SessionProvider.tsx";
import MessageItem from "@/components/message-item.tsx";
import {TypingBubble} from "@/components/typing-bubble.tsx";
import {Send, Timer} from "lucide-react";
import { Button } from './components/ui/button'

function App() {
    const {user, messages, users, sendMessage, markTyping, deleteMessage} = useSession()
    const [text, setText] = useState('')

    const bottomRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        // Scroll to bottom whenever messages change
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages.length]);

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
        markTyping(user.id)
    }

    const sendMessageWithTimer = (duration?: number) => {
        if (!text) return;
        sendMessage(text, duration);
        setText('');
    };

    const typingUsers = useMemo(() => users.filter(u => u.isTyping), [users])

    return (
        <>
            <div className="flex-1 overflow-y-auto px-4">
                <div>
                    <div className="flex flex-col items-start space-y-10 py-8 relative">
                        {messages.map(message => (
                            <MessageItem
                                key={message.id}
                                message={message}
                                own={user.id === message.userId}
                                user={user.id === message.userId ? user : users.find(u => u.id === message.userId)!}
                                onMessageDelete={deleteMessage}
                            />

                        ))}
                        <div ref={bottomRef}/>

                    </div>
                </div>
            </div>
            <div className="px-4 my-4 relative">
                {typingUsers.length ? <div className="flex gap-4 items-center py-4 absolute bottom-[100%]">
                    <div
                        className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 ">
                        {typingUsers.map(user => (<Avatar key={user.id}>
                            <AvatarImage src={user.avatar} alt={user.name} className="bg-white"/>
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>))}
                    </div>
                    <TypingBubble/>
                </div> : null}

                <form className="flex w-full items-center space-x-2" onSubmit={(e) => {
                    e.preventDefault()
                    sendMessageWithTimer()
                }}>
                    <input
                        data-slot="input"
                        value={text}
                        onChange={handleInput}
                        className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex-1"
                        id="message"
                        placeholder="Type your message..."
                        autoComplete="off"
                    />
                    <Button
                        type="button"
                        variant="outline"
                        size="default"
                        onClick={() => sendMessageWithTimer(30_000)}
                    >
                        <Timer/> 30s
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="default"
                        onClick={() => sendMessageWithTimer(60_000)}
                    >
                        <Timer/> 1m
                    </Button>
                    <Button
                        variant="outline"
                        size="default"
                        type="submit"
                    >
                        <Send/>
                    </Button>
                </form>
            </div>
        </>
    )
}

export default App
