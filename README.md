# Personal Portfolio Website

A modern, responsive portfolio website built with React showcasing my skills, projects, and professional experience.

## 🌟 Live Demo

**[View Live Site](https://your-portfolio.vercel.app)**

## 🚀 Features

- **Responsive Design**: Mobile-first approach with beautiful animations
- **Modern UI/UX**: Clean, professional design with smooth transitions
- **Contact Form**: Functional contact form with success feedback
- **Project Showcase**: Featured projects with detailed descriptions
- **Skills Section**: Interactive skill bars with proficiency levels
- **Smooth Navigation**: Single-page application with smooth scrolling
- **Accessibility**: WCAG compliant with proper focus management
- **Performance Optimized**: Fast loading with optimized assets

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Styling**: CSS3 with custom animations
- **Icons**: FontAwesome
- **Routing**: React Router DOM
- **Deployment**: Vercel/Netlify ready
- **Font**: Inter (Google Fonts)

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── Header.css
│   ├── Hero.js           # Hero section with intro
│   ├── Hero.css
│   ├── About.js          # About section with skills
│   ├── About.css
│   ├── Projects.js       # Project showcase
│   ├── Projects.css
│   ├── Contact.js        # Contact form
│   ├── Contact.css
│   ├── Footer.js         # Footer with links
│   └── Footer.css
├── App.js                # Main app component
├── App.css               # Global styles
├── index.js              # Entry point
└── index.css             # Base styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📝 Customization

### Personal Information

Update the following files with your information:

1. **Hero.js**: Update name, title, and description
2. **About.js**: Update personal info and skills
3. **Projects.js**: Add your own projects
4. **Contact.js**: Update contact information
5. **Footer.js**: Update name and social links

### Styling

- Colors: Update CSS variables in component files
- Fonts: Modify `index.css` for different fonts
- Layout: Adjust grid and flexbox properties

### Adding Projects

Edit `Projects.js` to add your projects:

```javascript
const projects = [
  {
    id: 1,
    title: "Your Project",
    description: "Project description",
    technologies: ["React", "Node.js"],
    image: "project-image-url",
    github: "github-link",
    live: "live-demo-link",
    featured: true
  }
];
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial portfolio"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Connect your GitHub account
   - Import your repository
   - Deploy automatically

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `build` folder
   - Or connect your GitHub repository

### GitHub Pages

1. **Add homepage to package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/portfolio"
   }
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add scripts to package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Design Features

- **Gradient Backgrounds**: Modern gradient combinations
- **Smooth Animations**: CSS transitions and transforms
- **Hover Effects**: Interactive elements with feedback
- **Card Design**: Clean project cards with overlays
- **Typography**: Professional font hierarchy
- **Color Scheme**: Consistent blue and gold theme

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: your.email@example.com
- **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourusername)
- **GitHub**: [Your GitHub](https://github.com/yourusername)

---

**Built with ❤️ using React**
