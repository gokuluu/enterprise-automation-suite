# Contributing to Enterprise Automation Suite

Thank you for your interest in contributing! This project represents production-deployed automation tools developed for real business operations in the fragrance industry.

## How to Contribute

### Reporting Issues

- Use GitHub Issues to report bugs or request features
- Include: expected behaviour, actual behaviour, steps to reproduce
- Label issues appropriately: `bug`, `enhancement`, `documentation`, `question`

### Submitting Code

1. **Fork** the repository and create your feature branch from `main`

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Write clear commit messages** following the conventional commits format:

   ```
   feat: add multi-currency converter to financial compiler
   fix: resolve fuzzy match false positives for short brand names
   docs: update setup guide with Apps Script IAM requirements
   ```

3. **Test your changes** against a personal Google Workspace environment before submitting

4. **Open a Pull Request** with:
   - A clear description of what changed and why
   - Screenshots or logs showing the before/after behaviour
   - Reference to any related Issue numbers

### Code Style Guidelines

- Follow the existing JSDoc comment pattern for all functions
- Include `@param`, `@return`, and `@example` tags on public functions
- Add inline comments for any non-obvious logic
- Keep functions small and single-purpose (< 50 lines preferred)

### Google Apps Script Specifics

- All configuration should go in `config.gs`, not in core logic files
- Sensitive values (Sheet IDs, emails) must use `PropertiesService` — never hard-code
- Target Apps Script V8 runtime compatibility
- Test with both personal and Workspace accounts where applicable

## Code of Conduct

All contributions are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Questions?

Open an Issue or connect on [LinkedIn](https://www.linkedin.com/in/gokuluu) — happy to discuss implementation details or collaboration opportunities.
