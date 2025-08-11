import React from 'react';
import { motion } from 'framer-motion';
import { Hash, Plus, X } from 'lucide-react';

const SpecialTokens = ({ 
  specialTokens, 
  customToken, 
  onCustomTokenChange, 
  onAddToken, 
  onRemoveToken 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl h-full p-4 sm:p-6"
    >
      <h2 className="text-base sm:text-lg font-semibold text-teal-400 mb-4">Special Tokens</h2>

      <div className="space-y-3">
        {Array.from(specialTokens.entries()).map(([token, id]) => (
          <div key={token} className="flex items-center justify-between p-2 sm:p-3 bg-slate-700/30 rounded-lg border border-slate-600/30">
            <div className="flex items-center space-x-2">
              <Hash className="w-4 h-4 text-teal-400" />
              <span className="font-mono text-xs sm:text-sm">{token}</span>
              <span className="text-xs text-slate-400">ID: {id}</span>
            </div>
            {!['<PAD>', '<UNK>', '<START>', '<END>'].includes(token) && (
              <button
                onClick={() => onRemoveToken(token)}
                className="p-1 hover:bg-slate-600/50 rounded transition-colors"
              >
                <X className="w-4 h-4 text-red-400" />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
        <input
          type="text"
          value={customToken}
          onChange={onCustomTokenChange}
          placeholder="Add custom token..."
          className="flex-1 px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50"
        />
        <button
          onClick={onAddToken}
          className="px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default SpecialTokens;
