# Custom Tokenizer - React Application

A modern, professional web application for training custom tokenizers, encoding text to tokens, and decoding tokens back to text. Built with React, Vite, and Tailwind CSS featuring a beautiful dark theme UI.

## ✨ Features

- **Text Input & Processing**: Advanced code editor with syntax highlighting for text input
- **Custom Tokenizer Training**: Learn vocabulary from input text with frequency-based tokenization
- **Special Tokens Management**: Predefined tokens (`<PAD>`, `<UNK>`, `<START>`, `<END>`) plus custom token support
- **Encoding & Decoding**: Convert text to token IDs and reconstruct text from tokens
- **Vocabulary Management**: Interactive table displaying learned vocabulary with token types
- **File Operations**: Export/import vocabulary as JSON files
- **Demo Corpus**: One-click loading of sample text for testing
- **Modern Dark Theme**: Professional slate/charcoal background with electric blue, teal, and purple accents
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion-powered transitions and micro-interactions

## 🏗️ Architecture

The application follows a modular component-based architecture for better maintainability and code organization:

```
src/
├── components/           # Reusable UI components
│   ├── Header.jsx       # Application header with logo and action buttons
│   ├── TokenizerControls.jsx  # Main action buttons (Train, Encode, Decode)
│   ├── TextInput.jsx    # CodeMirror editor for text input
│   ├── SpecialTokens.jsx # Special tokens management interface
│   ├── VocabularyTable.jsx # Vocabulary display table
│   └── ResultsPanels.jsx # Encoded/decoded output panels
├── utils/               # Business logic and utilities
│   └── CustomTokenizer.js # Core tokenizer implementation
├── App.jsx              # Main application component
├── main.jsx             # Application entry point
└── index.css            # Global styles and Tailwind CSS
```

## 🚀 Tech Stack

- **Frontend Framework**: React 19 with Hooks
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 with custom dark theme
- **Code Editor**: CodeMirror 6 with JavaScript syntax highlighting
- **Animations**: Framer Motion 12
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Language Support**: JavaScript/TypeScript

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tokanizor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Usage Guide

### 1. Getting Started
- The application loads with default special tokens (`<PAD>`, `<UNK>`, `<START>`, `<END>`)
- Use the "Load Demo" button to quickly populate the text input with sample content

### 2. Training the Tokenizer
1. Enter or paste text in the code editor
2. Click "Train Tokenizer" to learn vocabulary from the text
3. The system processes words by frequency and builds a vocabulary map
4. View learned tokens in the Vocabulary Table

### 3. Encoding Text
1. Ensure you have trained the tokenizer first
2. Enter text in the input area
3. Click "Encode Text" to convert text to token IDs
4. View encoded output in the left results panel

### 4. Decoding Tokens
1. After encoding, click "Decode Tokens"
2. View reconstructed text in the right results panel
3. Compare with original input to verify accuracy

### 5. Managing Special Tokens
- **Add Custom Tokens**: Type in the input field and click the plus button
- **Remove Tokens**: Click the X button on custom tokens (default tokens are protected)
- **View All Tokens**: See all tokens with their IDs and types in the Special Tokens panel

### 6. File Operations
- **Export Vocabulary**: Download current vocabulary as `vocab.json`
- **Import Vocabulary**: Load previously exported vocabulary files
- **Format**: JSON files contain vocabulary mappings, special tokens, and metadata

## 🔧 Component Details

### Header Component
- **Purpose**: Application branding and main action buttons
- **Features**: Responsive logo, title, and file operation buttons
- **Props**: `onLoadDemo`, `onImportVocabulary`, `onExportVocabulary`

### TokenizerControls Component
- **Purpose**: Main action buttons for tokenizer operations
- **Features**: Training state management, responsive button layout
- **Props**: `onTrain`, `onEncode`, `onDecode`, `isTraining`

### TextInput Component
- **Purpose**: Code editor for text input
- **Features**: CodeMirror integration, syntax highlighting, line numbers
- **Props**: `value`, `onChange`

### SpecialTokens Component
- **Purpose**: Management interface for special tokens
- **Features**: Token display, addition/removal, protected default tokens
- **Props**: `specialTokens`, `customToken`, `onCustomTokenChange`, `onAddToken`, `onRemoveToken`

### VocabularyTable Component
- **Purpose**: Display learned vocabulary in tabular format
- **Features**: Responsive table, sticky headers, token type indicators
- **Props**: `vocabulary`

### ResultsPanels Component
- **Purpose**: Display encoding and decoding results
- **Features**: Side-by-side panels, responsive layout, empty state handling
- **Props**: `encodedTokens`, `decodedText`

## 🎨 Customization

### Styling
- **Theme Colors**: Modify color schemes in `src/index.css`
- **Component Styling**: Update Tailwind classes in individual components
- **Animations**: Adjust Framer Motion parameters for different effects

### Functionality
- **Tokenizer Logic**: Extend `CustomTokenizer` class in `src/utils/CustomTokenizer.js`
- **New Components**: Add components to `src/components/` directory
- **State Management**: Modify state logic in `App.jsx`

## 📱 Responsive Design

The application uses Tailwind CSS responsive utilities for optimal viewing across devices:

- **Mobile (sm)**: Stacked layouts, smaller text, compact spacing
- **Tablet (md)**: Balanced layouts, medium text sizes
- **Desktop (lg)**: Full layouts, larger text, generous spacing
- **Large Desktop (xl, 2xl)**: Multi-column layouts, maximum content width

## 🔍 Technical Implementation

### CustomTokenizer Class
- **Vocabulary Management**: Uses Map data structures for efficient lookups
- **Token Processing**: Word-based tokenization with frequency counting
- **Special Tokens**: Protected system for managing special token types
- **Import/Export**: JSON serialization for vocabulary persistence

### State Management
- **React Hooks**: `useState` for component state, `useEffect` for initialization
- **Event Handlers**: Centralized in App component, passed down as props
- **Toast Notifications**: User feedback for all major operations

### Performance Optimizations
- **Memoized Components**: Efficient re-rendering with proper prop passing
- **Lazy Loading**: Components load only when needed
- **Responsive Images**: Optimized icon sizing for different screen sizes

## 🚧 Future Enhancements

- **Advanced Tokenization**: Support for subword tokenization algorithms
- **Model Persistence**: Save/load trained models to/from cloud storage
- **Batch Processing**: Handle multiple text files simultaneously
- **API Integration**: Connect to external NLP services
- **Real-time Collaboration**: Multi-user vocabulary building
- **Advanced Analytics**: Token frequency analysis and visualization

## 🐛 Troubleshooting

### Common Issues
1. **Import Errors**: Ensure all dependencies are installed with `npm install`
2. **Component Not Found**: Check import paths and component file names
3. **Styling Issues**: Verify Tailwind CSS is properly configured
4. **Performance**: Check for unnecessary re-renders in component props

### Development Tips
- Use React DevTools for component debugging
- Check browser console for JavaScript errors
- Verify file paths in import statements
- Test responsive design across different screen sizes

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For questions, issues, or contributions:
- Create an issue in the repository
- Review existing documentation
- Check component examples in the codebase

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
