import React from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { motion } from 'framer-motion';
import { formatMatrix } from '../../utils/mathUtils';

const MathDisplay = ({ title, children, matrix, inline = false }) => {
  return (
    <motion.div
      className="bg-gray-800/50 rounded-lg p-4 mb-4 border border-gray-700"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {title && (
        <h3 className="text-sm font-semibold text-blue-400 mb-3 font-mono">
          {title}
        </h3>
      )}
      <div className="text-white overflow-x-auto">
        {children}
      </div>
    </motion.div>
  );
};

export const MatrixDisplay = ({ matrix, label = 'R', decimals = 3 }) => {
  const formatted = formatMatrix(matrix, decimals);
  const rows = formatted.length;
  const cols = formatted[0].length;

  const latexMatrix = formatted
    .map(row => row.join(' & '))
    .join(' \\\\ ');

  return (
    <MathDisplay title={label}>
      <BlockMath math={`${label} = \\begin{bmatrix} ${latexMatrix} \\end{bmatrix}`} />
    </MathDisplay>
  );
};

export const FormulaDisplay = ({ formula, label }) => {
  return (
    <MathDisplay title={label}>
      <BlockMath math={formula} />
    </MathDisplay>
  );
};

export const InlineFormulaDisplay = ({ formula }) => {
  return (
    <span className="inline-block mx-1">
      <InlineMath math={formula} />
    </span>
  );
};

export default MathDisplay;
