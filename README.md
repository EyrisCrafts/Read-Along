# Read Along - Learn Norwegian

An interactive web application for learning Norwegian through reading articles with built-in vocabulary assistance and text-to-speech functionality.

![Read Along](https://img.shields.io/badge/Next.js-16.0.3-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)

## 🌟 Features

- **Interactive Reading Experience**: Click on any word in Norwegian articles to see its English translation
- **Sentence Translations**: Click on entire sentences to view full English translations
- **Vocabulary Builder**: Automatically saves clicked words to a personal vocabulary list
- **Text-to-Speech**: Listen to Norwegian words and sentences using the browser's speech synthesis
- **Difficulty Levels**: Articles categorized as Beginner, Intermediate, and Advanced
- **Modern UI**: Beautiful, responsive design with dark mode support
- **Multiple Articles**: Access to a collection of Norwegian articles covering various topics

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm/bun)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd read-along
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

1. **Select an Article**: Choose from the list of articles on the left sidebar. Articles are color-coded by difficulty:
   - 🟢 Green: Beginner
   - 🟡 Yellow: Intermediate
   - 🔴 Red: Advanced

2. **Learn Words**: Click on any highlighted Norwegian word to see its English translation in a popover

3. **Learn Sentences**: Click on entire sentences (highlighted on hover) to see full English translations

4. **Build Vocabulary**: Words you click are automatically added to your vocabulary list on the right sidebar

5. **Listen**: Click on a word or sentence again (when the popover is open) to hear it pronounced in Norwegian

6. **Switch Articles**: Select a different article to start a new reading session (vocabulary list resets)

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) (Popover)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes) for dark mode support
- **Utilities**: `clsx` and `tailwind-merge` for conditional styling

## 📁 Project Structure

```
read-along/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main application page
│   │   ├── layout.tsx        # Root layout with theme provider
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── ui/
│   │   │   ├── card.tsx      # Card component
│   │   │   └── popover.tsx   # Popover component
│   │   └── theme-provider.tsx # Theme context provider
│   └── lib/
│       ├── data.ts           # Articles, dictionary, and translations
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── package.json
├── tsconfig.json
└── README.md
```

## 🎯 Key Features Explained

### Word-Level Learning
- Norwegian words that have translations in the dictionary are highlighted
- Clicking a word shows its English meaning in a popover
- The word is automatically added to your vocabulary list

### Sentence-Level Learning
- Sentences with available translations are clickable
- Clicking a sentence shows the full English translation
- Helps understand context and sentence structure

### Vocabulary Tracking
- All clicked words are saved in a vocabulary list
- Words appear in reverse chronological order (most recent first)
- Vocabulary list resets when switching articles

### Text-to-Speech
- Uses the browser's built-in Web Speech API
- Supports Norwegian language pronunciation
- Click words or sentences when their popover is open to hear pronunciation

## 🎨 Customization

### Adding New Articles

Edit `src/lib/data.ts` to add new articles:

```typescript
{
  id: "unique-id",
  title: "Norwegian Title",
  englishTitle: "English Title",
  difficulty: "Beginner" | "Intermediate" | "Advanced",
  content: "Norwegian article content..."
}
```

### Adding Dictionary Entries

Add word translations to the `dictionary` object in `src/lib/data.ts`:

```typescript
export const dictionary: Record<string, string> = {
  "word": "translation",
  // ...
};
```

### Adding Sentence Translations

Add sentence translations to the `sentenceTranslations` object in `src/lib/data.ts`:

```typescript
export const sentenceTranslations: Record<string, string> = {
  "Norwegian sentence.": "English translation.",
  // ...
};
```

## 🚢 Building for Production

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more Norwegian articles
- Expand the dictionary
- Improve translations
- Enhance the UI/UX
- Add new features

## 📄 License

This project is private and not licensed for public use.

## 🙏 Acknowledgments

- Norwegian language content and translations
- Built with modern web technologies for optimal learning experience

---

Happy learning! 📚🇳🇴
