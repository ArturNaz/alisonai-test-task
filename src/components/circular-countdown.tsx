import React, { useEffect, useState } from "react";

interface CircularCountdownProps {
    startTime: number;
    endTime: number;
    color?: string;
    size?: number;
    strokeWidth?: number;
}

export const CircularCountdown: React.FC<CircularCountdownProps> = ({
    startTime,
    endTime,
    color = "gray",
    size = 20,
    strokeWidth = 2
}) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const update = () => {
            const now = Date.now();
            const total = endTime - startTime;
            const passed = now - startTime;
            const pct = Math.min(Math.max((passed / total) * 100, 0), 100);
            setProgress(pct);
        };

        update();
        const interval = setInterval(update, 100);
        return () => clearInterval(interval);
    }, [startTime, endTime]);

    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (progress / 100);

    return (
        <svg width={size} height={size}>
            <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#e5e7eb"
                strokeWidth={strokeWidth}
                fill="none"
            />
            <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={color}
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
        </svg>
    );
};
