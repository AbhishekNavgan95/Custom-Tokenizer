import React from 'react';
import { motion } from 'framer-motion';
import { Code, FileText, Upload, Download } from 'lucide-react';

const Header = ({ onLoadDemo, onImportVocabulary, onExportVocabulary }) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
        {/* Top Row - Logo and Action Buttons */}
        <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Code className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent leading-tight">
                Custom Tokenizer
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm leading-tight">
                Train, encode, and decode text with custom vocabulary
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              onClick={onLoadDemo}
              className="flex items-center justify-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-2 bg-slate-700/50 hover:bg-slate-700/70 border border-slate-600/50 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/20 text-xs sm:text-sm font-medium"
            >
              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden sm:inline">Load Demo</span>
              <span className="sm:hidden">Demo</span>
            </button>

            <label className="flex items-center justify-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-2 bg-slate-700/50 hover:bg-slate-700/70 border border-slate-600/50 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer text-xs sm:text-sm font-medium">
              <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden sm:inline">Import Vocab</span>
              <span className="sm:hidden">Import</span>
              <input
                type="file"
                accept=".json"
                onChange={onImportVocabulary}
                className="hidden"
              />
            </label>

            <button
              onClick={onExportVocabulary}
              className="flex items-center justify-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/30 text-xs sm:text-sm font-medium"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden sm:inline">Export Vocab</span>
              <span className="sm:hidden">Export</span>
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
