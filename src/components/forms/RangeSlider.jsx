// FILE: src/components/forms/RangeSlider.jsx
import React from 'react';
import { formatCurrency } from '../../utils/formatters';

const RangeSlider = ({
  label,
  name,
  min = 0,
  max = 10000000,
  step = 100000,
  value,
  onChange,
  formatValue,
  showValue = true,
  className = '',
}) => {
  const displayValue = formatValue
    ? formatValue(value)
    : typeof value === 'number'
    ? formatCurrency(value)
    : value;

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <div className="flex items-center justify-between mb-2">
          <label htmlFor={name} className="text-sm font-medium text-text-base">
            {label}
          </label>
          {showValue && (
            <span className="text-sm font-semibold text-primary">{displayValue}</span>
          )}
        </div>
      )}
      <div className="relative">
        <input
          id={name}
          name={name}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          className="w-full h-2 bg-border rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #2F80ED 0%, #2F80ED ${percentage}%, #E5E7EB ${percentage}%, #E5E7EB 100%)`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-text-light">{formatValue ? formatValue(min) : formatCurrency(min)}</span>
        <span className="text-xs text-text-light">{formatValue ? formatValue(max) : formatCurrency(max)}</span>
      </div>
    </div>
  );
};

export default RangeSlider;
