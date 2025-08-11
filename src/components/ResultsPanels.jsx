import React from 'react';
import { motion } from 'framer-motion';

const ResultsPanels = ({ encodedTokens, decodedText }) => {
  return (
    <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6 py-6 md:py-8">
      {/* Encoded Output */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-blue-400 mb-4">Encoded Output</h3>
        <div className="bg-slate-900/50 border border-slate-600/30 rounded-lg p-3 sm:p-4 min-h-[100px] sm:min-h-[120px]">
          {encodedTokens.length > 0 ? (
            <div className="space-y-2">
              <div className="text-xs sm:text-sm text-slate-400">Token IDs:</div>
              <div className="font-mono text-xs sm:text-sm text-blue-300 break-all">
                [{encodedTokens.join(', ')}]
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-3">Count: {encodedTokens.length} tokens</div>
            </div>
          ) : (
            <div className="text-slate-500 text-xs sm:text-sm italic">
              Click "Encode Text" to see token IDs here
            </div>
          )}
        </div>
      </motion.div>

      {/* Decoded Output */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-teal-400 mb-4">Decoded Output</h3>
        <div className="bg-slate-900/50 border border-slate-600/30 rounded-lg p-3 sm:p-4 min-h-[100px] sm:min-h-[120px]">
          {decodedText ? (
            <div className="space-y-2">
              <div className="text-xs sm:text-sm text-slate-400">Reconstructed Text:</div>
              <div className="text-xs sm:text-sm text-teal-300 leading-relaxed">
                {decodedText}
              </div>
            </div>
          ) : (
            <div className="text-slate-500 text-xs sm:text-sm italic">
              Click "Decode Tokens" to see reconstructed text here
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ResultsPanels;
