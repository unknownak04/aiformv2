# 🎨 Artistic Form Builder

A beautiful, AI-powered form builder with glassmorphism design and dynamic backgrounds. Create stunning forms with intelligent field generation using Google's Gemini AI.

## ✨ Features

- **🤖 AI-Powered Form Generation**: Uses Google Gemini AI to generate contextually appropriate form fields
- **🎨 Glassmorphism Design**: Beautiful Apple-style glass effects and gradients
- **🖼️ Dynamic Backgrounds**: Support for both images and videos as form backgrounds
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **⚡ Real-time Preview**: Live preview of your forms as you build them
- **🎭 Animated Interactions**: Smooth animations with Framer Motion
- **🔍 Smart Search Input**: Vanishing placeholder input with particle effects

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Google Generative AI** - AI-powered form generation
- **Glassmorphism UI** - Modern glass-style components

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/artistic-form-builder.git
cd artistic-form-builder
```

2. Install dependencies:
```bash
npm install
```

3. Set up your Gemini API key:
   - Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Update the API key in `src/utils/geminiApi.js`

4. Start the development server:
```bash
npm run dev
```

## 🎯 Usage

1. **Get Started**: Click the "Get Started" button or use the search input
2. **Describe Your Form**: Type what kind of form you want to create (e.g., "contact form for my website")
3. **AI Generation**: The AI will generate appropriate form fields based on your description
4. **Customize**: Add, edit, or remove form fields as needed
5. **Choose Background**: Select from sample images/videos or upload your own
6. **Preview**: See your form in action with the live preview
7. **Export**: Use your form in your projects

## 🎨 Design Features

- **Black & White Gradient Theme**: Elegant monochromatic design
- **Glassmorphism Effects**: Translucent elements with backdrop blur
- **Smooth Animations**: Engaging micro-interactions
- **Modern Typography**: Clean, readable fonts
- **Responsive Layout**: Adapts to all screen sizes

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   ├── FormBuilder.jsx  # Main form builder interface
│   ├── FormPreview.jsx  # Live form preview
│   └── ...
├── data/                # Sample data (images, videos)
├── utils/               # Utility functions
│   └── geminiApi.js     # AI integration
├── index.css           # Global styles
└── App.jsx             # Main application component
```

## 🤖 AI Integration

The project uses Google's Gemini AI to intelligently generate form fields based on natural language descriptions. The AI understands context and creates appropriate:

- Field types (text, email, textarea, select, radio)
- Field labels and placeholders
- Form structure and flow

## 🎭 Animation Features

- **Vanishing Input**: Text dissolves into particles on submit
- **Smooth Transitions**: Page transitions with spring animations
- **Hover Effects**: Interactive button and card animations
- **Loading States**: Elegant loading animations

## 🌟 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Generative AI for intelligent form generation
- Framer Motion for smooth animations
- Tailwind CSS for rapid styling
- Pexels for sample background images

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

Made with ❤️ and AI ✨