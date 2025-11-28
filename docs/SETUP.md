# Setup Guide

This guide will help you set up the Air University website clone on your local machine.

## Quick Start

### Method 1: Direct Browser Access (Simplest)

1. Download or clone the repository
2. Navigate to the project folder
3. Double-click `index.html` to open in your default browser

### Method 2: Using Live Server (Recommended for Development)

#### For VS Code Users:

1. Install the "Live Server" extension from VS Code marketplace
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The website will open at `http://localhost:5500`

#### For Other Editors:

Use any local server solution:

**Python (if installed):**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then visit `http://localhost:8000`

**Node.js (if installed):**
```bash
npx http-server
```
Then visit `http://localhost:8080`

## Customization Steps

### 1. Update Content

#### Home Page (`index.html`)
- Edit the hero section text
- Update statistics
- Modify feature cards
- Change call-to-action buttons

#### About Page (`pages/about.html`)
- Update vision and mission statements
- Modify statistics
- Edit core values

#### Programs Page (`pages/programs.html`)
- Add or remove program cards
- Update program descriptions
- Change instructor names

#### Contact Page (`pages/contact.html`)
- Update contact information
- Change map location
- Modify FAQ items

### 2. Replace Images

1. Place your images in `assets/images/` folder
2. Update image paths in HTML files:
   ```html
   <img src="assets/images/your-image.jpg" alt="Description">
   ```

### 3. Customize Colors

Edit `assets/css/main.css`:

```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    --accent-color: #your-color;
    /* Add more custom colors */
}
```

### 4. Change Fonts

Add Google Fonts to `<head>` section:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

Update CSS:

```css
body {
    font-family: 'Your Font', sans-serif;
}
```

### 5. Modify Navigation

Edit the navigation menu in each HTML file:

```html
<ul>
    <li><a href="your-page.html">Your Link</a></li>
</ul>
```

## Adding New Pages

1. Create a new HTML file in the `pages/` folder
2. Copy the structure from an existing page
3. Create corresponding CSS file in `assets/css/`
4. Add navigation link in all pages
5. Update the active class logic in JavaScript

Example structure for a new page:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Page - Air University</title>
    <link rel="stylesheet" href="../assets/css/main.css">
    <link rel="stylesheet" href="../assets/css/your-page.css">
</head>
<body>
    <!-- Your content here -->
    <script src="../assets/js/main.js"></script>
</body>
</html>
```

## Development Tips

### Testing Responsiveness

1. **Chrome DevTools**: Press F12 → Click device toolbar icon
2. **Firefox DevTools**: Press F12 → Click responsive design mode
3. Test on actual devices when possible

### Browser Testing

Test your changes across multiple browsers:
- Chrome
- Firefox
- Safari (Mac)
- Edge

### Performance Optimization

1. **Optimize Images**:
   - Use WebP format when possible
   - Compress images (TinyPNG, ImageOptim)
   - Use appropriate image sizes

2. **Minify CSS/JS** (for production):
   - Use online tools or build tools
   - Remove comments and whitespace

3. **Enable Caching**:
   - Configure server caching headers
   - Use service workers (advanced)

## Deployment

### GitHub Pages

1. Push code to GitHub repository
2. Go to repository Settings
3. Navigate to Pages section
4. Select branch and folder
5. Click Save
6. Your site will be live at `https://yourusername.github.io/repo-name`

### Netlify

1. Create account on Netlify
2. Drag and drop project folder
3. Site will be deployed automatically
4. Configure custom domain (optional)

### Traditional Web Hosting

1. Get hosting service (HostGator, Bluehost, etc.)
2. Upload files via FTP/SFTP
3. Ensure `index.html` is in root directory
4. Configure domain settings

## Troubleshooting

### Images Not Loading
- Check file paths are correct
- Ensure images are in `assets/images/` folder
- Verify image file extensions match

### CSS Not Applied
- Check CSS file paths in HTML
- Clear browser cache (Ctrl+F5)
- Verify CSS file exists in correct location

### JavaScript Not Working
- Check browser console for errors (F12)
- Ensure JavaScript files are loaded
- Verify file paths are correct

### Mobile Menu Not Working
- Check if JavaScript is loaded
- Verify checkbox ID matches label's `for` attribute
- Clear cache and reload

## Best Practices

1. **Keep Backups**: Always backup before making major changes
2. **Test Locally**: Test changes before deployment
3. **Use Version Control**: Commit changes regularly
4. **Comment Your Code**: Add comments for complex sections
5. **Validate HTML/CSS**: Use W3C validators

## Getting Help

If you encounter issues:

1. Check browser console for errors
2. Review documentation
3. Search for similar issues online
4. Open an issue on GitHub
5. Contact support

## Next Steps

After setup:

1. Customize content and images
2. Test on different devices
3. Optimize performance
4. Deploy to production
5. Monitor and maintain

---

**Happy Coding! 🚀**
