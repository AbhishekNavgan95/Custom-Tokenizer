// Test file to verify imports
import React from 'react';
import { motion } from 'framer-motion';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { toast, Toaster } from 'react-hot-toast';
import { Code, Hash, Type } from 'lucide-react';

console.log('All imports successful!');
console.log('React:', React);
console.log('Motion:', motion);
console.log('CodeMirror:', CodeMirror);
console.log('JavaScript extension:', javascript);
console.log('One Dark theme:', oneDark);
console.log('Toast:', toast, Toaster);
console.log('Icons:', Code, Hash, Type);
