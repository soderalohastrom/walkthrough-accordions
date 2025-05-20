# Interactive Story Collection with Peek Accordions

A React application that combines walkthrough-style navigation with interactive peek accordions to create an engaging story/documentation platform. Each story in the collection can contain multiple sections with expandable content and "peek-a-boo" elements like side notes, illustrations, or quotes.

## Features

### Core Functionality
- [x] Story Collection Management
  - Create new stories
  - Delete existing stories
  - View all stories in navigation sidebar
  - Last updated tracking

- [x] Interactive Story Viewing
  - Expandable accordion sections
  - Peek-a-boo content support
  - Multiple content types (notes, illustrations, quotes)
  - Smooth animations and transitions

- [x] Section Management
  - Add new sections to stories
  - Edit section content
  - Multiple content types per section

### Technical Features
- [x] React 18 with Vite for fast development
- [x] CSS Modules for styled components
- [x] TypeScript for type safety
- [ ] Persistent storage (in progress)
  - Local storage for development
  - SQLite for production
  - Export/Import functionality

## Project Structure

```
src/
├── components/
│   ├── NavigationSidebar/    # Left navigation component
│   ├── StoryManager/         # Story CRUD operations
│   ├── StoryView/           # Story display with accordions
│   └── shared/              # Shared components
├── services/
│   ├── storage/             # Storage implementation
│   └── types/              # TypeScript definitions
└── utils/                  # Helper functions
```

## Storage Strategy

The application implements a flexible storage strategy:

1. **Development Mode**
   - Uses localStorage for rapid development
   - Includes mock data for testing

2. **Production Mode**
   - SQLite database for persistent storage
   - File-based storage that works with static hosting
   - Export/Import functionality for data backup

3. **Deployment Options**
   - GitHub Pages compatible
   - Vercel/Netlify ready
   - Self-hosted option with SQLite

## Getting Started

1. Clone the repository:
```bash
git clone [repository-url]
cd walkthrough-accordions
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Development Guidelines

### Adding New Stories
1. Use the "Create New Story" button in the Story Manager
2. Provide a unique title
3. Add sections as needed

### Adding Sections
1. Open a story in view mode
2. Click "Add Section"
3. Fill in:
   - Section title
   - Main content
   - Optional peek content (note/illustration/quote)

### Content Types
- **Main Content**: Primary narrative or information
- **Notes**: Side information or anecdotes
- **Illustrations**: Visual content or diagrams
- **Quotes**: Notable excerpts or references

## Deployment

### GitHub Pages
1. Update `vite.config.js` with correct base URL
2. Run build command
3. Deploy to gh-pages branch

### Self-Hosted
1. Build the project
2. Set up SQLite database
3. Configure server endpoints

### Static Hosting (Vercel/Netlify)
1. Connect repository
2. Configure build settings
3. Deploy

## Future Enhancements

- [ ] Rich text editing
- [ ] Image upload support
- [ ] Collaborative editing
- [ ] Version history
- [ ] Search functionality
- [ ] Tags and categories
- [ ] Export to PDF/HTML
- [ ] Public/Private story settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## License

MIT License - See LICENSE file for details