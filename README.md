# Space-Themed Portfolio Website

## Overview
A futuristic, dynamic personal portfolio website with a space-themed animated background featuring stars, galaxies, and nebula gradients. The design is sleek, responsive, and interactive, with smooth animations throughout.

## Features

### Space-Themed Animated Background
- Dynamic canvas-based animation with twinkling stars
- Colorful nebula gradients that slowly move across the background
- Smooth parallax scrolling effect

### Responsive Design
- Fully responsive layout that works on all device sizes
- Mobile-friendly navigation with hamburger menu
- Adaptive content arrangement for different screen sizes

### Interactive Elements
- Glitch text effect on the hero section
- Floating card animations
- Hover effects on project cards
- Animated skill bars
- Glowing social icons that follow the user as they scroll

## Sections

### Hero Section
- Your name with a glitch effect
- Professional tagline (Web Developer | AI Enthusiast)
- Bold call-to-action button with gradient hover effect

### About Me
- Floating card-style layout
- Clean typography for easy reading
- Subtle animation effects

### Projects Section
- Dynamic grid showcasing your projects
- Hover animations with glowing border effect
- Project details including technologies used
- Links to live demos and source code

### Skills Section
- Animated icons with pulsing effect
- Progress bars showing skill proficiency
- Categorized skills (Frontend, Backend, Other)

### Contact Section
- Clean contact form with validation
- Glowing interactive social icons
- Smooth animations on form elements

## Customization

### Personalization
1. Replace "YOUR NAME" in the hero section with your actual name
2. Update the tagline to match your expertise
3. Fill in your actual information in the About Me section
4. Add your real projects to the Projects section
5. Adjust skill levels in the Skills section to match your abilities
6. Update social media links with your profiles

### Color Scheme
The color scheme can be easily modified by changing the CSS variables in the `:root` selector at the top of the `styles.css` file:

```css
:root {
    --primary-color: #8a2be2; /* Purple */
    --secondary-color: #00bfff; /* Deep Sky Blue */
    --accent-color: #ff1493; /* Deep Pink */
    --background-color: #0a0a1a; /* Very Dark Blue */
    --text-color: #ffffff; /* White */
    --card-bg-color: rgba(20, 20, 40, 0.7); /* Semi-transparent Dark Blue */
}
```

### Background Animation
You can customize the space background by modifying parameters in the `initSpaceBackground()` function in `script.js`:

- Adjust star count, colors, and sizes
- Change nebula colors, sizes, and movement patterns
- Modify animation speeds and effects

## Technologies Used
- HTML5
- CSS3 (with CSS Variables and Flexbox/Grid)
- JavaScript (Vanilla JS with Canvas API)
- Font Awesome for icons
- Google Fonts (Orbitron and Roboto)

## Browser Compatibility
Tested and working on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Installation
Simply download or clone the repository and open `index.html` in your browser. No build process or dependencies required.

## License
Feel free to use this template for your personal portfolio. Attribution is appreciated but not required.

---

Enjoy your new space-themed portfolio website! If you have any questions or need assistance with customization, feel free to reach out.