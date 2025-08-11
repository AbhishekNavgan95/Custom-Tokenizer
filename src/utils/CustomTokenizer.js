// Custom Tokenizer implementation
export class CustomTokenizer {
  constructor() {
    this.vocab = new Map();
    this.specialTokens = new Map();
    this.reverseVocab = new Map();
    this.nextId = 0;
  }

  addSpecialToken(token) {
    if (!this.specialTokens.has(token)) {
      this.specialTokens.set(token, this.nextId);
      this.vocab.set(token, this.nextId);
      this.reverseVocab.set(this.nextId, token);
      this.nextId++;
    }
  }

  train(text) {
    // Simple word-based tokenization with frequency counting
    const words = text.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 0);

    const wordFreq = new Map();
    words.forEach(word => {
      wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
    });

    // Sort by frequency and add to vocabulary
    const sortedWords = Array.from(wordFreq.entries())
      .sort((a, b) => b[1] - a[1]);

    sortedWords.forEach(([word, freq]) => {
      if (!this.vocab.has(word)) {
        this.vocab.set(word, this.nextId);
        this.reverseVocab.set(this.nextId, word);
        this.nextId++;
      }
    });

    return this.vocab.size;
  }

  encode(text) {
    const words = text.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 0);

    return words.map(word => {
      if (this.vocab.has(word)) {
        return this.vocab.get(word);
      } else if (this.specialTokens.has('<UNK>')) {
        return this.specialTokens.get('<UNK>');
      } else {
        return -1; // Unknown token
      }
    });
  }

  decode(tokens) {
    return tokens.map(id => {
      if (this.reverseVocab.has(id)) {
        return this.reverseVocab.get(id);
      } else {
        return '<UNK>';
      }
    }).join(' ');
  }

  getVocabulary() {
    return Array.from(this.vocab.entries()).map(([token, id]) => ({
      token,
      id,
      isSpecial: this.specialTokens.has(token)
    }));
  }

  exportVocabulary() {
    return {
      vocab: Object.fromEntries(this.vocab),
      specialTokens: Object.fromEntries(this.specialTokens),
      nextId: this.nextId
    };
  }

  importVocabulary(data) {
    this.vocab = new Map(Object.entries(data.vocab));
    this.specialTokens = new Map(Object.entries(data.specialTokens));
    this.nextId = data.nextId;
    
    // Rebuild reverse vocabulary
    this.reverseVocab = new Map();
    this.vocab.forEach((id, token) => {
      this.reverseVocab.set(id, token);
    });
  }
}
