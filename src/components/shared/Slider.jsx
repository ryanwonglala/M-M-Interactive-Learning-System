import React from 'react';
import { motion } from 'framer-motion';

const Slider = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 0.01,
  unit = '',
  showValue = true,
  color = 'blue'
}) => {
  const colorClasses = {
    blue: 'text-blue-400',
    red: 'text-red-400',
    green: 'text-green-400',
  };

  return (
    <motion.div
      className="mb-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-medium text-gray-300">
          {label}
        </label>
        {showValue && (
          <span className={`text-sm font-mono ${colorClasses[color] || colorClasses.blue}`}>
            {value.toFixed(2)}{unit}
          </span>
        )}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </motion.div>
  );
};

export default Slider;
