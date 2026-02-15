import React from 'react';
import { Minus, Plus } from 'lucide-react';

export const QuantityPicker = ({ value, onChange, min = 1 }) => {
  return (
    <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden w-fit">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-r border-slate-200 dark:border-slate-800"
        disabled={value <= min}
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-12 text-center font-medium text-sm tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-l border-slate-200 dark:border-slate-800"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
