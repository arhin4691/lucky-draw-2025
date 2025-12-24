# Lucky Draw Roll Pair 幸運抽獎配對

A beautiful, modern lottery drawing application built with Next.js 16, featuring synchronized rolling slots with stunning glassmorphic design and rainbow animations.

## Features

✨ **Dual Rolling Slots**: Synchronized name and prize rolling animations  
🎨 **Glassmorphism Design**: Apple-inspired liquid glass UI with backdrop blur effects  
🌈 **Animated Background**: Smooth rainbow gradient animation (configurable to video)  
🔄 **Duplicate Control**: Toggle between allowing/disallowing duplicate winners  
💾 **LocalStorage Persistence**: All data saved automatically  
🌏 **Bilingual Support**: Switch between English and Traditional Chinese  
📱 **Fully Responsive**: Mobile-friendly design  
🎭 **Framer Motion**: Smooth animations throughout  

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Library**: Material-UI (MUI)
- **Animations**: Framer Motion
- **Styling**: CSS Modules (glassmorphism effects)
- **Data Storage**: LocalStorage

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. **Add Participants**: Enter participant names in the left panel
2. **Set Prize Count**: Enter the number of prizes to draw
3. **Configure Duplicates**: Toggle whether participants can win multiple times
4. **Draw**: Click the "Draw" button to start the rolling animation
5. **View Results**: See all winners and their prizes in the results section
6. **Restart**: Reshuffle remaining pools without clearing data
7. **Reset**: Clear all data and start fresh
8. **Language**: Click the language toggle to switch between English/Chinese

## Customization

### Background Video

To use a video background instead of the rainbow gradient, modify the `backgroundType` in the app state:

```typescript
settings: {
  backgroundType: 'video',
  videoUrl: '/path/to/your/video.mp4',
}
```

## Project Structure

```
lucky-draw-roll-pair/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main application page
│   ├── page.module.css     # Page styles
│   └── globals.css         # Global styles
├── components/
│   ├── AnimatedBackground.tsx      # Background component
│   ├── ParticipantInput.tsx        # Participant input component
│   ├── PrizeInput.tsx              # Prize count input
│   ├── RollingSlot.tsx             # Slot machine component
│   ├── ResultsList.tsx             # Results display
│   ├── ConfirmDialog.tsx           # Confirmation dialogs
│   └── *.module.css                # Component styles
├── lib/
│   ├── utils.ts            # Utility functions
│   └── translations.ts     # i18n translations
├── types/
│   └── index.ts            # TypeScript types
└── package.json
```

## Features in Detail

### Rolling Animation
- Vertical slot machine effect with blurred previous/next items
- 3-second rolling duration with smooth easing
- Scale animation on result reveal

### Data Persistence
- Automatic saving to LocalStorage
- Maintains state across browser sessions
- Stores participants, prizes, results, and settings

### Duplicate Modes
- **Allow Duplicates**: Participants remain in pool after winning
- **No Duplicates**: Winners are removed from participant pool
- Prizes are always unique (removed after being drawn)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Credits

Built with ❤️ using Next.js, Material-UI, and Framer Motion
