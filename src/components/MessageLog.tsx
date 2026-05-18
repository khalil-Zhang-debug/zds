import React from 'react';

interface MessageLogProps {
  messages: string[];
}

export function MessageLog({ messages }: MessageLogProps) {
  return (
    <div className="bg-gray-900 border-4 border-gray-700 p-4 w-full max-w-md">
      <h3 className="text-white pixel-font text-xs mb-2">BATTLE LOG</h3>
      <div className="flex flex-col gap-1">
        {messages.map((msg, idx) => (
          <span
            key={idx}
            className={`pixel-font text-xs ${idx === 0 ? 'text-yellow-400' : 'text-gray-400'}`}
          >
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
}
