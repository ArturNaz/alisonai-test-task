
export const TypingBubble = () => {
    return (
        <div className="inline-block bg-muted rounded-lg px-3 py-2 rounded-bl-none">
            <div className="flex items-center h-4">
                <span className="w-1 h-1 mr-1 rounded-full typing-dot" style={{animationDelay: '200ms'}}/>
                <span className="w-1 h-1 mr-1 rounded-full typing-dot" style={{animationDelay: '300ms'}}/>
                <span className="w-1 h-1 rounded-full typing-dot" style={{animationDelay: '400ms'}}/>
            </div>
        </div>
    );
};

