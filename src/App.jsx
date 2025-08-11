import React, { useState, useEffect } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import { CustomTokenizer } from './utils/CustomTokenizer';
import Header from './components/Header';
import TokenizerControls from './components/TokenizerControls';
import TextInput from './components/TextInput';
import SpecialTokens from './components/SpecialTokens';
import VocabularyTable from './components/VocabularyTable';
import ResultsPanels from './components/ResultsPanels';

function App() {
    const [tokenizer] = useState(() => new CustomTokenizer());
    const [inputText, setInputText] = useState('');
    const [encodedTokens, setEncodedTokens] = useState([]);
    const [decodedText, setDecodedText] = useState('');
    const [customSpecialToken, setCustomSpecialToken] = useState('');
    const [isTraining, setIsTraining] = useState(false);

    // Initialize default special tokens
    useEffect(() => {
        tokenizer.addSpecialToken('<PAD>');
        tokenizer.addSpecialToken('<UNK>');
        tokenizer.addSpecialToken('<START>');
        tokenizer.addSpecialToken('<END>');
    }, [tokenizer]);

    const handleTrainTokenizer = async () => {
        if (!inputText.trim()) {
            toast.error('Please enter some text to train the tokenizer');
            return;
        }

        setIsTraining(true);

        // Simulate training delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const vocabSize = tokenizer.train(inputText);
        setIsTraining(false);

        toast.success(`Tokenizer trained successfully! Vocabulary size: ${vocabSize}`);
    };

    const handleEncode = () => {
        if (!inputText.trim()) {
            toast.error('Please enter some text to encode');
            return;
        }

        const tokens = tokenizer.encode(inputText);
        setEncodedTokens(tokens);
        toast.success('Text encoded successfully!');
    };

    const handleDecode = () => {
        if (encodedTokens.length === 0) {
            toast.error('Please encode some text first');
            return;
        }

        const text = tokenizer.decode(encodedTokens);
        setDecodedText(text);
        toast.success('Tokens decoded successfully!');
    };

    const handleAddSpecialToken = () => {
        if (!customSpecialToken.trim()) {
            toast.error('Please enter a special token');
            return;
        }

        if (customSpecialToken.includes(' ')) {
            toast.error('Special tokens cannot contain spaces');
            return;
        }

        tokenizer.addSpecialToken(customSpecialToken);
        setCustomSpecialToken('');
        toast.success(`Special token "${customSpecialToken}" added successfully!`);
    };

    const handleRemoveSpecialToken = (token) => {
        if (['<PAD>', '<UNK>', '<START>', '<END>'].includes(token)) {
            toast.error('Cannot remove default special tokens');
            return;
        }

        tokenizer.specialTokens.delete(token);
        tokenizer.vocab.delete(token);
        toast.success(`Special token "${token}" removed successfully!`);
    };

    const handleExportVocabulary = () => {
        const data = tokenizer.exportVocabulary();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'vocab.json';
        a.click();
        URL.revokeObjectURL(url);
        toast.success('Vocabulary exported successfully!');
    };

    const handleImportVocabulary = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                tokenizer.importVocabulary(data);
                toast.success('Vocabulary imported successfully!');
            } catch (error) {
                toast.error('Failed to import vocabulary file');
            }
        };
        reader.readAsText(file);
    };

    const loadDemoCorpus = () => {
        const demoText = `The quick brown fox jumps over the lazy dog. This is a sample text corpus that demonstrates how the custom tokenizer works. It contains various words and punctuation that will be processed during training.

Machine learning and natural language processing are fascinating fields that deal with understanding and generating human language. Tokenization is a fundamental step in many NLP pipelines.

This demo corpus includes technical terms, common words, and various sentence structures to showcase the tokenizer's capabilities.`;

        setInputText(demoText);
        toast.success('Demo corpus loaded successfully!');
    };

    const vocabulary = tokenizer.getVocabulary();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100">
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#1e293b',
                        color: '#f1f5f9',
                        border: '1px solid #475569'
                    }
                }}
            />

            {/* Header Component */}
            <Header
                onLoadDemo={loadDemoCorpus}
                onImportVocabulary={handleImportVocabulary}
                onExportVocabulary={handleExportVocabulary}
            />

            {/* Tokenizer Controls Component */}
            <TokenizerControls
                onTrain={handleTrainTokenizer}
                onEncode={handleEncode}
                onDecode={handleDecode}
                isTraining={isTraining}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Text Input Component */}
                <TextInput
                    value={inputText}
                    onChange={setInputText}
                />

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
                    {/* Left Column - Special Tokens Component */}
                    <div className="xl:col-span-1 space-y-6">
                        <SpecialTokens
                            specialTokens={tokenizer.specialTokens}
                            customToken={customSpecialToken}
                            onCustomTokenChange={(e) => setCustomSpecialToken(e.target.value)}
                            onAddToken={handleAddSpecialToken}
                            onRemoveToken={handleRemoveSpecialToken}
                        />
                    </div>

                    {/* Right Column - Vocabulary Table Component */}
                    <div className="xl:col-span-2 space-y-6">
                        <VocabularyTable vocabulary={vocabulary} />
                    </div>
                </div>

                {/* Results Panels Component */}
                <ResultsPanels
                    encodedTokens={encodedTokens}
                    decodedText={decodedText}
                />
            </div>
        </div>
    );
}

export default App;