import type { ReactNode } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { motion } from 'framer-motion';
import { formatMatrix } from '../../utils/mathUtils';

interface MathDisplayProps {
  title?: string;
  children: ReactNode;
}

const MathDisplay = ({ title, children }: MathDisplayProps) => (
  <motion.div
    className="bg-gray-800/50 rounded-lg p-4 mb-4 border border-gray-700"
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3 }}
  >
    {title && <h3 className="text-sm font-semibold text-blue-400 mb-3 font-mono">{title}</h3>}
    <div className="text-white overflow-x-auto">{children}</div>
  </motion.div>
);

interface MatrixDisplayProps {
  matrix: number[][];
  label?: string;
  decimals?: number;
}

export const MatrixDisplay = ({ matrix, label = 'R', decimals = 3 }: MatrixDisplayProps) => {
  const formatted = formatMatrix(matrix, decimals);
  const latexMatrix = formatted.map((row) => row.join(' & ')).join(' \\\\ ');

  return (
    <MathDisplay title={label}>
      <BlockMath math={`${label} = \\begin{bmatrix} ${latexMatrix} \\end{bmatrix}`} />
    </MathDisplay>
  );
};

interface FormulaDisplayProps {
  formula: string;
  label?: string;
}

export const FormulaDisplay = ({ formula, label }: FormulaDisplayProps) => (
  <MathDisplay title={label}>
    <BlockMath math={formula} />
  </MathDisplay>
);

export const InlineFormulaDisplay = ({ formula }: { formula: string }) => (
  <span className="inline-block mx-1">
    <InlineMath math={formula} />
  </span>
);

export default MathDisplay;
