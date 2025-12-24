# Resume ATS - Modern Resume Processing Application

A modern, responsive web application built with React and Tailwind CSS for optimizing resumes for Applicant Tracking Systems (ATS). The application features a beautiful two-column layout with drag-and-drop file upload, real-time job description analysis, and dynamic resume rendering.

## ✨ Features

### 🎨 Modern UI/UX Design
- **Responsive Layout**: Two-column design that adapts to various screen sizes
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Smooth Animations**: Fade-in effects, loading spinners, and micro-interactions
- **Professional Styling**: Clean, modern interface using Tailwind CSS

### 📁 File Upload System
- **Drag & Drop**: Intuitive file upload with visual feedback
- **File Validation**: Supports PDF, DOC, DOCX, and TXT files (max 5MB)
- **Progress Indicators**: Real-time upload progress with animations
- **Error Handling**: Comprehensive error messages and validation

### 📝 Job Description Input
- **Character Counter**: Real-time character count with visual feedback
- **Smart Validation**: Prevents overly long descriptions
- **Helpful Tips**: Guidance for better optimization results
- **Processing States**: Visual feedback during analysis

### 📄 Resume Rendering
- **Dynamic Content**: Professional resume layout with contact info, experience, skills, and education
- **ATS Optimization**: Simulated optimization with keyword matching
- **Export Options**: Download and preview functionality
- **Responsive Design**: Optimized for both desktop and mobile viewing

### 🔧 Technical Features
- **React Hooks**: Modern state management with useState and useEffect
- **Component Architecture**: Modular, reusable components
- **Performance Optimized**: Efficient rendering and minimal re-renders
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd resume-ats
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
resume-ats/
├── src/
│   ├── components/
│   │   ├── ResumeUploader.jsx      # File upload component
│   │   ├── JobDescriptionInput.jsx # Job description input
│   │   └── ResumeRenderer.jsx      # Resume display component
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles and Tailwind
├── public/                         # Static assets
├── package.json                    # Dependencies and scripts
├── tailwind.config.js             # Tailwind CSS configuration
├── vite.config.js                 # Vite build configuration
└── README.md                      # Project documentation
```

## 🎯 Usage

1. **Upload Resume**: Drag and drop or click to upload your resume file
2. **Enter Job Description**: Paste the job description in the text area
3. **Process Resume**: Click the "Process Resume" button to generate the optimized version
4. **View Results**: The optimized resume will appear on the right side with ATS improvements

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6) - Used for buttons, links, and accents
- **Success**: Green (#10B981) - Used for success states and confirmations
- **Warning**: Yellow (#F59E0B) - Used for warnings and alerts
- **Error**: Red (#EF4444) - Used for errors and destructive actions

### Typography
- **Headings**: Inter font family with various weights
- **Body Text**: System font stack for optimal readability
- **Monospace**: Used for code and technical content

### Spacing
- Consistent spacing scale using Tailwind's spacing utilities
- Responsive padding and margins for different screen sizes

## 🔧 Customization

### Adding New File Types
Edit the `validateFile` function in `ResumeUploader.jsx`:

```javascript
const allowedTypes = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  // Add your new MIME type here
]
```

### Modifying Resume Layout
Update the `ResumeRenderer.jsx` component to change the resume structure and styling.

### Theme Customization
Modify `tailwind.config.js` to customize colors, fonts, and other design tokens.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Lucide React** for beautiful icons
- **Tailwind CSS** for utility-first styling
- **Vite** for fast development and building
- **React** for the component-based architecture

---

Built with ❤️ using React and Tailwind CSS
