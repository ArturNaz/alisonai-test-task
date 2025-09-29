import {Button} from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {useSession} from "@/SessionProvider.tsx";
import {Minus, Plus} from "lucide-react";
import {Avatar, AvatarImage} from "@/components/ui/avatar.tsx";
import type {User} from "@/hooks/use-collaborative-session.ts";
import {chatTime} from "@/lib/utils.ts";
import {useMemo} from "react";

export function SidebarOptInForm() {
    const {counter, users, user, increment, decrement} = useSession()
    const lastUser = useMemo(() => [...users, user].find(u => u.id === counter.user), [user, users])

    return (
        <Card className="gap-2 py-4 shadow-none">
            <CardHeader>
                <CardTitle>
                    Shared Counter
                </CardTitle>
            </CardHeader>
            <CardContent className="px-4">
                <Counter count={counter.value} lastUser={lastUser} updatedAt={counter.timestamp} user={user} increment={increment} decrement={decrement}/>
            </CardContent>
        </Card>
    )
}

type CounterProps = {
    count: number;
    user: User;
    lastUser?: User;
    updatedAt: number;
    increment: (userId: User['id']) => void;
    decrement: (userId: User['id']) => void;
};

export default function Counter({
    count,
    user,
    lastUser,
    updatedAt,
    increment,
    decrement,
}: CounterProps) {
    return (
        <div className="flex flex-col items-center justify-center">

            <div className="flex items-center space-x-4 mb-4">
                <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => decrement(user.id)}
                >
                    <Minus/>
                </Button>
                <span className="text-xl font-bold w-12 text-center">{count}</span>

                <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => increment(user.id)}
                >
                    <Plus/>
                </Button>
            </div>
            {lastUser && <div
                className="group hover:bg-muted/50 relative flex min-w-0 cursor-pointer items-center gap-3 p-2 w-full">
                <Avatar className="relative flex size-8 shrink-0 overflow-hidden rounded-full">
                    <AvatarImage className="aspect-square size-full" src={lastUser?.avatar}/>
                </Avatar>
                <div className="min-w-0 grow">
                    <div className="flex justify-between">
                        <span className="text-sm font-medium">{lastUser.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                                    <span
                                        className="text-muted-foreground truncate text-start text-sm max-w-40">{chatTime(updatedAt)}</span>
                    </div>
                </div>
            </div>}

        </div>
    );
}