import React from 'react';
import { Mech } from '@/types/game';

interface HealthBarProps {
  mech: Mech;
  align: 'left' | 'right';
}

export function HealthBar({ mech, align }: HealthBarProps) {
  const healthPercent = (mech.hp / mech.maxHp) * 100;
  const healthColor = healthPercent > 50 ? '#2ed573' : healthPercent > 25 ? '#ffa502' : '#ff4757';

  return (
    <div className={`flex flex-col gap-2 ${align === 'right' ? 'items-end' : 'items-start'}`}>
      <span className="text-white pixel-font text-xs" style={{ color: mech.color }}>
        {mech.name}
      </span>
      <div className="w-48 h-6 bg-gray-800 border-4 border-gray-600 relative">
        <div
          className="h-full transition-all duration-200"
          style={{
            width: `${healthPercent}%`,
            backgroundColor: healthColor,
            marginLeft: align === 'right' ? 'auto' : 0,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white pixel-font text-xs">
            {mech.hp}/{mech.maxHp}
          </span>
        </div>
      </div>
      {mech.isDefending && (
        <span className="text-yellow-400 pixel-font text-xs">DEFENDING</span>
      )}
    </div>
  );
}
