import React, {memo} from 'react';
import {chatTime, cn} from "@/lib/utils.ts";
import type { User} from "@/hooks/use-collaborative-session.ts";
import {Avatar, AvatarImage, AvatarFallback} from "@radix-ui/react-avatar";
import {Button} from "@/components/ui/button.tsx";
import { Trash } from "lucide-react";
import type {ChatMessage} from "@/hooks/use-chat-broadcast.ts";
import {CircularCountdown} from "@/components/circular-countdown.tsx";

type MessageItemProps = {
    message: ChatMessage,
    own: boolean,
    user?: User,
    onMessageDelete:(id: ChatMessage["id"]) => void
}
const MessageItem: React.FC<MessageItemProps> = ({ message, own, user, onMessageDelete}) => {
    return (
        <div className={cn('flex gap-2 w-full', own && 'flex-row-reverse')}>
            <Avatar className="relative flex size-8 shrink-0 overflow-hidden rounded-full" >
                <AvatarImage src={user?.avatar}/>
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className={cn(
                "group flex flex-col space-y-1 max-w-1/2",
                own ? ' items-end' : ' items-start'
            )}>
                <div className={cn(
                    'flex items-center rounded-lg px-3 py-2  relative',
                    own ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-muted rounded-bl-none',
                    message.deleted && 'bg-transparent border border-slate-200 text-slate-300',
                )}>
                    <p className="text-sm">{message.content} {message.expiresAt }</p>
                    {message.expiresAt && !message.deleted && (
                        <div className={cn(
                            "flex items-center absolute",
                            own ? ' -left-8' : '-right-8'
                        )}>
                            <CircularCountdown
                                startTime={message.timestamp}
                                endTime={message.expiresAt}
                                size={20}
                                strokeWidth={2}
                            />
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-1 px-2">
                    <span className="text-muted-foreground block text-xs">{chatTime(message.timestamp)}</span>
                </div>

            </div>

            {!message.expiresAt && !message.deleted && own && <Button onClick={() => onMessageDelete(message.id)} variant="ghost" size="icon" className="size-8">
                <Trash/>
            </Button>}

        </div>
    );
}

export default memo(MessageItem);