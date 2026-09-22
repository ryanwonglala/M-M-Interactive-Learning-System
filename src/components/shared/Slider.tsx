import { motion } from 'framer-motion';

export type SliderColor = 'blue' | 'red' | 'green' | 'purple' | 'yellow' | 'gray';

interface SliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  showValue?: boolean;
  color?: SliderColor;
  disabled?: boolean;
}

const colorClasses: Record<SliderColor, string> = {
  blue: 'text-blue-400',
  red: 'text-red-400',
  green: 'text-green-400',
  purple: 'text-purple-400',
  yellow: 'text-yellow-400',
  gray: 'text-gray-400',
};

const Slider = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 0.01,
  unit = '',
  showValue = true,
  color = 'blue',
  disabled = false,
}: SliderProps) => (
  <motion.div
    className="mb-4"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex justify-between items-center mb-2">
      <label className="text-sm font-medium text-gray-300">{label}</label>
      {showValue && (
        <span className={`text-sm font-mono ${colorClasses[color]}`}>
          {value.toFixed(2)}
          {unit}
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
      className={`w-full ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={disabled}
    />
    <div className="flex justify-between text-xs text-gray-500 mt-1">
      <span>
        {min}
        {unit}
      </span>
      <span>
        {max}
        {unit}
      </span>
    </div>
  </motion.div>
);

export default Slider;
