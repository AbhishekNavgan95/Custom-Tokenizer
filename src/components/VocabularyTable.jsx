import React from 'react';
import { motion } from 'framer-motion';

const VocabularyTable = ({ vocabulary }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 space-y-2 sm:space-y-0">
        <h2 className="text-base sm:text-lg font-semibold text-green-400">Learned Vocabulary</h2>
        <span className="text-xs sm:text-sm text-slate-400">
          {vocabulary.length} tokens
        </span>
      </div>

      <div className="overflow-x-auto max-h-64 sm:max-h-80 overflow-y-auto">
        <table className="w-full">
          <thead className="sticky top-0 bg-slate-800/80 backdrop-blur-sm z-10">
            <tr className="border-b border-slate-600/50">
              <th className="text-left py-2 px-2 sm:px-3 text-slate-300 font-medium text-xs sm:text-sm">Token</th>
              <th className="text-left py-2 px-2 sm:px-3 text-slate-300 font-medium text-xs sm:text-sm">ID</th>
              <th className="text-left py-2 px-2 sm:px-3 text-slate-300 font-medium text-xs sm:text-sm">Type</th>
            </tr>
          </thead>
          <tbody>
            {vocabulary.map(({ token, id, isSpecial }) => (
              <tr key={token} className="border-b border-slate-700/30 hover:bg-slate-700/20">
                <td className="py-2 px-2 sm:px-3 font-mono text-xs sm:text-sm">
                  {token}
                </td>
                <td className="py-2 px-2 sm:px-3 text-xs sm:text-sm text-slate-300">
                  {id}
                </td>
                <td className="py-2 px-2 sm:px-3">
                  {isSpecial ? (
                    <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Special
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30">
                      Learned
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default VocabularyTable;
