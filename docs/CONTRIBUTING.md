# Contributing Guide

Thank you for your interest in contributing to the Air University Website Clone project! This document provides guidelines and instructions for contributing.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [How to Contribute](#how-to-contribute)
4. [Development Guidelines](#development-guidelines)
5. [Pull Request Process](#pull-request-process)
6. [Style Guide](#style-guide)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors, regardless of experience level, gender, gender identity and expression, sexual orientation, disability, personal appearance, body size, race, ethnicity, age, religion, or nationality.

### Expected Behavior

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Be open to constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

## Getting Started

### Prerequisites

- Basic knowledge of HTML, CSS, and JavaScript
- A text editor (VS Code recommended)
- Git for version control
- A GitHub account

### Setting Up Development Environment

1. **Fork the Repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/Air-universty-clone.git
   cd Air-universty-clone
   ```

3. **Add Upstream Remote**
   ```bash
   git remote add upstream https://github.com/original-owner/Air-universty-clone.git
   ```

4. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce**
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (browser, OS, etc.)

**Bug Report Template:**
```markdown
**Description:**
A clear description of the bug

**To Reproduce:**
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected Behavior:**
What you expected to happen

**Screenshots:**
Add screenshots if applicable

**Environment:**
- Browser: [e.g., Chrome 91]
- OS: [e.g., Windows 10]
- Device: [e.g., Desktop]
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Rationale** for the enhancement
- **Possible implementation** approach
- **Alternative solutions** considered
- **Mockups or examples** (if applicable)

### Types of Contributions

We welcome various types of contributions:

1. **Bug Fixes**: Fix existing bugs
2. **Features**: Add new functionality
3. **Documentation**: Improve or add documentation
4. **Design**: Improve UI/UX
5. **Performance**: Optimize code
6. **Testing**: Add or improve tests
7. **Refactoring**: Improve code quality

## Development Guidelines

### Code Organization

```
├── index.html          # Home page
├── pages/              # Other HTML pages
├── assets/
│   ├── css/           # Stylesheets
│   ├── js/            # JavaScript files
│   └── images/        # Images
└── docs/              # Documentation
```

### HTML Guidelines

- Use semantic HTML5 elements
- Include proper meta tags
- Add alt attributes to images
- Use ARIA labels for accessibility
- Keep structure consistent across pages
- Indent with 4 spaces

**Example:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
</head>
<body>
    <main>
        <section class="section-name">
            <!-- Content -->
        </section>
    </main>
</body>
</html>
```

### CSS Guidelines

- Use CSS variables for colors and common values
- Follow BEM naming convention when applicable
- Mobile-first responsive design
- Group related properties
- Add comments for complex sections
- Avoid !important unless absolutely necessary

**Example:**
```css
/* Component Name */
.component {
    /* Layout */
    display: flex;
    flex-direction: column;
    
    /* Spacing */
    padding: 20px;
    margin-bottom: 30px;
    
    /* Visual */
    background: var(--primary-color);
    border-radius: 10px;
    
    /* Animation */
    transition: all 0.3s ease;
}

.component:hover {
    transform: translateY(-5px);
}
```

### JavaScript Guidelines

- Use ES6+ features
- Write modular, reusable code
- Add comments for complex logic
- Handle errors gracefully
- Use meaningful variable names
- Follow camelCase naming convention

**Example:**
```javascript
// Function description
function handleFormSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate data
    if (validateForm(data)) {
        submitForm(data);
    }
}
```

### Responsive Design

- Test on multiple screen sizes
- Use relative units (rem, em, %)
- Implement touch-friendly interfaces
- Optimize images for different screens

**Breakpoints:**
```css
/* Mobile: < 480px */
/* Tablet: 481px - 768px */
@media (min-width: 481px) { }

/* Desktop: 769px - 1024px */
@media (min-width: 769px) { }

/* Large Desktop: > 1024px */
@media (min-width: 1025px) { }
```

## Pull Request Process

### Before Submitting

1. **Update your fork**
   ```bash
   git fetch upstream
   git merge upstream/main
   ```

2. **Test your changes**
   - Check all pages load correctly
   - Test on different browsers
   - Test responsive design
   - Verify no console errors

3. **Update documentation**
   - Update README if needed
   - Add/update comments
   - Update CHANGELOG.md

### Submitting Pull Request

1. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

2. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create Pull Request**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Fill in the template
   - Wait for review

### Commit Message Format

Use conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(programs): add search functionality
fix(navbar): resolve mobile menu toggle issue
docs(readme): update installation instructions
style(css): improve button hover effects
```

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

## Testing
Describe how you tested your changes

## Screenshots
Add screenshots if applicable

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have tested on multiple browsers
- [ ] I have tested responsive design
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
```

## Style Guide

### Naming Conventions

- **Files**: lowercase with hyphens (e.g., `about-us.html`)
- **CSS Classes**: lowercase with hyphens (e.g., `.nav-menu`)
- **JavaScript**: camelCase (e.g., `handleClick`)
- **Constants**: UPPERCASE (e.g., `MAX_WIDTH`)

### Best Practices

1. **Keep it Simple**: Write clear, readable code
2. **DRY Principle**: Don't Repeat Yourself
3. **Consistent Formatting**: Follow existing patterns
4. **Comment Complex Code**: Help others understand
5. **Test Thoroughly**: Ensure quality

## Questions?

If you have questions:

1. Check existing documentation
2. Search closed issues
3. Ask in discussions
4. Open a new issue

## Recognition

Contributors will be:
- Listed in README
- Mentioned in release notes
- Appreciated for their work!

---

**Thank you for contributing! 🎉**
