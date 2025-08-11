import React from 'react';
import { motion } from 'framer-motion';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { Type } from 'lucide-react';

const TextInput = ({ value, onChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 sm:p-6 mb-6 lg:mb-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 space-y-2 sm:space-y-0">
        <h2 className="text-base sm:text-lg font-semibold text-blue-400">Text Input</h2>
        <div className="flex items-center space-x-2">
          <Type className="w-4 h-4 text-slate-400" />
          <span className="text-xs sm:text-sm text-slate-400">Code Editor</span>
        </div>
      </div>

      <div className="border border-slate-600/50 rounded-lg overflow-hidden">
        <CodeMirror
          value={value}
          onChange={onChange}
          extensions={[javascript()]}
          theme={oneDark}
          height="300px"
          basic={{
            lineNumbers: true,
            lineWrapping: true
          }}
        />
      </div>
    </motion.div>
  );
};

export default TextInput;
