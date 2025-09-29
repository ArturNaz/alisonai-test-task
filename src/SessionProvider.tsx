import { createContext, useContext, type ReactNode } from 'react';
import  { useCollaborativeSession} from "@/hooks/use-collaborative-session.ts";

type SessionContextType = ReturnType<typeof useCollaborativeSession>

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export const SessionProvider = ({ children, userId, userName, avatar }: {
    children: ReactNode;
    userId: string;
    userName: string;
    avatar: string;
}) => {

    const session = useCollaborativeSession({ user:{ id: userId, name:userName, avatar } });

    return (
        <SessionContext.Provider value={session}>
            {children}
        </SessionContext.Provider>
    );
};

export const useSession = () => {
    const context = useContext(SessionContext);
    if (!context) {
        throw new Error('useSession must be used within a SessionProvider');
    }
    return context;
};

