# Contributing to Personal Website

Thank you for your interest in contributing to this personal website project! While this is primarily a personal portfolio, I welcome contributions that improve the codebase, fix bugs, or enhance the overall quality.

## 🤝 How to Contribute

### Reporting Issues

If you find a bug or have a suggestion for improvement:

1. Check if the issue already exists in the [Issues](https://github.com/geremora/personal-website/issues) section
2. If not, create a new issue with:
   - Clear description of the problem or suggestion
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Screenshots if applicable

### Making Changes

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/personal-website.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-improvement
   ```

3. **Make your changes**
   - Follow the existing code style and patterns
   - Ensure TypeScript types are properly defined
   - Test your changes locally

4. **Commit your changes**
   ```bash
   git commit -am 'Add meaningful commit message'
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-improvement
   ```

6. **Create a Pull Request**
   - Provide a clear description of your changes
   - Reference any related issues
   - Include screenshots for UI changes

## 📋 Development Guidelines

### Code Style

- **TypeScript**: Use proper typing, avoid `any`
- **Components**: Follow React functional component patterns
- **Naming**: Use descriptive names for variables and functions
- **Comments**: Only add comments for complex logic, not obvious code
- **Formatting**: The project uses ESLint for consistent formatting

### Project Structure

- Keep components modular and reusable
- Store data in the `src/data/` directory
- Define types in `src/types/` or alongside the data
- Follow the existing folder structure

### Testing Changes

Before submitting:

```bash
npm run build    # Ensure the project builds successfully
npm run lint     # Check for linting errors
npm run dev      # Test locally
```

## 🎯 What We're Looking For

Contributions that are especially welcome:

- **Bug fixes** - Any functional issues
- **Performance improvements** - Better loading times, optimization
- **Accessibility** - Better a11y support
- **Code quality** - Refactoring, better TypeScript usage
- **Documentation** - Improvements to README or code comments
- **Security** - Any security-related improvements

## 🚫 What We're Not Looking For

Please avoid:

- Major design changes (this reflects personal branding)
- Adding heavy dependencies
- Changing core content (this is personal information)
- Breaking changes without discussion

## 💡 Suggestions Welcome

Even if you can't contribute code, I appreciate:

- Feedback on the website structure
- Suggestions for better practices
- Ideas for performance improvements
- Reports of any issues you encounter

## 📞 Questions?

Feel free to:

- Open an issue for discussion
- Contact me via [LinkedIn](https://www.linkedin.com/in/gerardojuliomora/)
- Check existing issues and PRs for context

---

Thanks for helping make this project better! 🚀