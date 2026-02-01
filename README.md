# this.Fin Portfolio

A modern, responsive developer portfolio website showcasing full-stack development skills with a sleek purple theme and glassmorphism effects.

## 🚀 Features

- **Responsive Design**: Optimized for all devices with mobile-first approach
- **Purple Theme**: Custom purple color scheme with glassmorphism effects
- **Smooth Navigation**: Sticky navigation bar with smooth scrolling
- **Mobile Menu**: Hamburger menu for mobile devices
- **Hero Section**: Eye-catching introduction with profile image
- **About Section**: Personal story and statistics
- **Skills Section**: Technical skills with proficiency levels
- **Projects Section**: Showcase of completed projects
- **Contact Section**: Contact information and social links
- **Footer**: Branding, quick links, and social media

- **Dedicated Contact Pages**: Separate pages under `pages/` for email, phone, and city with a small page-specific stylesheet (`src/style/pages.css`).

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling with gradients, animations, and responsive design
- **JavaScript**: Interactive navigation and mobile menu functionality
- **Unicode Symbols**: Custom icons without external dependencies

## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for better development experience)

## 🚀 Getting Started

1. **Clone the repository**:

    ```bash
    git clone https://github.com/alfinbudiyanto/my_portofolio.git
    cd my_portofolio
    ```

2. **Open the website**:
    - Option 1: Double-click `index.html` to open in your browser
    - Option 2: Use a local server (recommended):

        ```bash
        # Using Python (if installed)
        python -m http.server 8000

        # Using Node.js (if installed)
        npx http-server

        # Or any other local server
        ```

        Then navigate to `http://localhost:8000`

## 📁 Project Structure

```
my_portofolio/
├── index.html                      # Main portfolio page
├── pages/                          # Dedicated simple pages (email, phone, city)
├── src/
│   ├── assets/
│   │   └── images/                 # Logo and profile images
│   ├── js/
│   │   └── index.js                # JavaScript functionality
│   └── style/
│       ├── global.css              # Main stylesheet
│       └── pages.css               # Page-specific styles for files in `pages/`
└── README.md                       # This file
```

## 🎨 Customization

### Personal Information

Update the following in `index.html`:

- Name and title in hero section
- About text and statistics
- Skills list and proficiency levels
- Project descriptions
- Contact information (email, phone, location)
- Social media links in footer

### Styling

Modify `src/style/global.css` to:

- Change color scheme (purple theme variables)
- Adjust layout and spacing
- Customize animations and effects

### Images

Replace images in `src/assets/images/`:

- `logo.png`: Your personal logo
- `its_me.jpeg`: Your profile picture

## ⚠️ Important Attentions

### Non-Functional Features

The following features are currently placeholders and need to be updated:

1. **Project Links**: All project "View Project" buttons currently link to `#` (placeholder). Update the `href` attributes in the projects section to point to actual project URLs, GitHub repositories, or demo sites.

2. **Social Media Links**: Social media icons in the footer currently link to `#`. Update the `href` attributes to your actual social media profiles:
    - GitHub
    - LinkedIn
    - Twitter/X
    - Email

3. **Contact Information**: The contact section contains placeholder data:
    - Email: `your.email@example.com`
    - Phone: `+1 (123) 456-7890`
    - Location: `Your City, Country`

    Replace these with your real contact information.

4. **Copyright Year**: The footer shows "© 2026" - update this to the current year if needed.

### Missing Features

- **Contact Form**: Currently only displays contact information. Consider adding a functional contact form using services like Formspree, Netlify Forms, or a backend solution.
- **Project Filtering**: Projects are displayed statically. Could add filtering by technology or category.
- **Dark/Light Mode**: Currently only has one theme. Could add theme switching functionality.
- **Analytics**: No tracking or analytics implemented.

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Alfin Budiyanto**

- Full Stack Developer
- Student at STMIK El Rahma Yogyakarta
- Portfolio: [this.Fin Portfolio](https://alfinbudiyanto.github.io/my_portofolio)

---

Built with ❤️ using HTML, CSS & JavaScript
