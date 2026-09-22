import { useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { moduleById, learningPath } from '../../data/modules';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';

interface ModuleLayoutProps {
  moduleId: string;
  leftPanel: ReactNode;
  centerCanvas: ReactNode;
  rightPanel: ReactNode;
  bottomBar?: ReactNode;
}

const ModuleLayout = ({ moduleId, leftPanel, centerCanvas, rightPanel, bottomBar }: ModuleLayoutProps) => {
  const { t, L } = useLanguage();
  const { markVisited, isCompleted } = useProgress();
  const meta = moduleById.get(moduleId);

  useEffect(() => {
    if (meta) markVisited(moduleId);
  }, [moduleId, meta, markVisited]);

  const next = meta ? learningPath.find((m) => m.order === meta.order + 1) : undefined;
  const linked = (meta?.linkedModules ?? [])
    .map((id) => moduleById.get(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark to-engineering-blue">
      {/* Header */}
      <motion.div
        className="bg-gray-900/50 border-b border-gray-700 px-4 sm:px-6 py-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Link to="/" className="text-sm text-blue-400 hover:text-blue-300 mb-2 inline-block">
                {L('← Back to Knowledge Map', '← 返回知识图谱')}
              </Link>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">
                  {meta ? t(meta.title) : moduleId}
                </h1>
                {isCompleted(moduleId) && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-green-600/20 text-green-400 rounded-full border border-green-600/50 whitespace-nowrap">
                    {L('✓ Completed', '✓ 已完成')}
                  </span>
                )}
              </div>
              <p className="text-gray-400 text-sm sm:text-base">{meta ? t(meta.description) : ''}</p>
            </div>
            {meta && (
              <div className="hidden sm:block text-right text-xs text-gray-500 whitespace-nowrap">
                {L('Module', '模块')} {meta.order}/{learningPath.length}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid — canvas first on mobile */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[calc(100vh-220px)]">
          {/* Center Canvas */}
          <motion.div
            className="order-1 lg:order-2 lg:col-span-6 bg-gray-900/30 rounded-lg overflow-hidden border border-gray-700 relative min-h-[320px]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {centerCanvas}
          </motion.div>

          {/* Left Panel - Concept Explanation */}
          <motion.div
            className="order-2 lg:order-1 lg:col-span-3 bg-gray-900/50 rounded-lg p-4 sm:p-6 lg:overflow-y-auto border border-gray-700"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-lg font-semibold text-blue-400 mb-4 flex items-center">
              <span className="mr-2">📖</span>
              {L('Concepts', '概念')}
            </h2>
            {leftPanel}
          </motion.div>

          {/* Right Panel - Math Display & Controls */}
          <motion.div
            className="order-3 lg:col-span-3 bg-gray-900/50 rounded-lg p-4 sm:p-6 lg:overflow-y-auto border border-gray-700"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-lg font-semibold text-blue-400 mb-4 flex items-center">
              <span className="mr-2">∑</span>
              {L('Mathematics', '数学')}
            </h2>
            {rightPanel}
          </motion.div>
        </div>

        {/* Bottom Bar - Quiz / Links / Next */}
        <motion.div
          className="mt-6 bg-gray-900/50 rounded-lg p-4 sm:p-6 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {bottomBar}

          {linked.length > 0 && (
            <div className={bottomBar ? 'mt-6' : ''}>
              <h3 className="text-sm font-semibold text-gray-400 mb-3">
                {L('Related Concepts:', '相关概念：')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {linked.map((m) => (
                  <Link
                    key={m.id}
                    to={`/module/${m.id}`}
                    className="px-3 py-1 text-sm bg-blue-600/20 text-blue-400 rounded-full hover:bg-blue-600/30 transition-colors border border-blue-600/50"
                  >
                    {t(m.shortTitle)}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {next && (
            <div className="mt-6 pt-4 border-t border-gray-800 flex justify-end">
              <Link
                to={`/module/${next.id}`}
                className="text-sm font-semibold text-blue-400 hover:text-blue-300"
              >
                {L('Next in learning path:', '学习路径下一站：')} {t(next.shortTitle)} →
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ModuleLayout;
