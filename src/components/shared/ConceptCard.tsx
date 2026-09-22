import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export type ConceptCardType = 'info' | 'warning' | 'success' | 'error';

interface ConceptCardProps {
  title?: string;
  children: ReactNode;
  type?: ConceptCardType;
}

const typeStyles: Record<ConceptCardType, string> = {
  info: 'border-blue-500 bg-blue-500/10',
  warning: 'border-yellow-500 bg-yellow-500/10',
  success: 'border-green-500 bg-green-500/10',
  error: 'border-red-500 bg-red-500/10',
};

const iconMap: Record<ConceptCardType, string> = {
  info: '💡',
  warning: '⚠️',
  success: '✓',
  error: '✗',
};

const ConceptCard = ({ title, children, type = 'info' }: ConceptCardProps) => (
  <motion.div
    className={`border-l-4 rounded-r-lg p-4 mb-4 ${typeStyles[type]}`}
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
  >
    <div className="flex items-start">
      <span className="text-2xl mr-3">{iconMap[type]}</span>
      <div className="flex-1">
        {title && <h4 className="font-semibold text-white mb-2">{title}</h4>}
        <div className="text-sm text-gray-300">{children}</div>
      </div>
    </div>
  </motion.div>
);

export default ConceptCard;
