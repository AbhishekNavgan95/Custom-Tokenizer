import React from 'react';
import { Play, Code, RotateCcw } from 'lucide-react';

const TokenizerControls = ({ 
  onTrain, 
  onEncode, 
  onDecode, 
  isTraining 
}) => {
  return (
    <div className="flex flex-col px-4 py-6 md:py-8 sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
      <button
        onClick={onTrain}
        disabled={isTraining}
        className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/30 text-sm font-medium"
      >
        {isTraining ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Training...</span>
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            <span>Train Tokenizer</span>
          </>
        )}
      </button>

      <button
        onClick={onEncode}
        className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/30 text-sm font-medium"
      >
        <Code className="w-4 h-4" />
        <span>Encode Text</span>
      </button>

      <button
        onClick={onDecode}
        className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/30 text-sm font-medium"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Decode Tokens</span>
      </button>
    </div>
  );
};

export default TokenizerControls;
