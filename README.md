# Personal Website - Gerardo Mora

A modern, professional personal website showcasing software engineering expertise and services. Built with clean, maintainable code following industry best practices.

## ✨ Features

- **Responsive Design** - Optimized for all device sizes
- **Modern Tech Stack** - Next.js 15, React 19, TypeScript, Tailwind CSS
- **Performance Focused** - Fast loading with optimized assets
- **Clean Architecture** - Well-organized code structure with TypeScript interfaces
- **Professional Content** - Showcases services, experience, projects, and technologies
- **Interactive UI** - Expandable sections for better content organization

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/geremora/personal-website.git
cd personal-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🛠️ Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm start          # Start production server
npm run lint       # Run ESLint
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── ai-solutions/      # AI Solutions page
│   ├── contact/           # Contact page
│   ├── projects/          # Projects showcase
│   ├── services/          # Services offered
│   ├── technologies/      # Tech stack display
│   └── layout.tsx         # Root layout
├── components/            # Reusable React components
├── data/                  # Static data and constants
└── types/                 # TypeScript type definitions
```

## 🎨 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 🔧 Customization

### Adding New Content

1. **Services**: Update `src/data/services.ts`
2. **Experience**: Modify `src/data/experience.ts`
3. **Technologies**: Edit `src/data/technologies.ts`
4. **Contact Info**: Update `src/components/Footer.tsx` and `src/app/contact/page.tsx`

### Styling

The project uses Tailwind CSS for styling. Key design principles:

- Clean, minimal design
- Professional color palette
- Consistent spacing and typography
- Mobile-first responsive approach

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically on every push

### Other Platforms

```bash
npm run build
npm start
```

The built application will be in the `.next` folder.

## 🤝 Contributing

This is a personal website, but contributions for improvements are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Gerardo Mora** - Senior Software Engineer & Fractional CTO

- LinkedIn: [gerardojuliomora](https://www.linkedin.com/in/gerardojuliomora/)
- GitHub: [geremora](https://github.com/geremora)
- Website: [Live Demo](https://your-domain.com)

---

Built with ❤️ using modern web technologies. Feel free to use this as a template for your own personal website!
