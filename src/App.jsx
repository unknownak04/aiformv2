import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import FormBuilder from './components/FormBuilder'
import FormPreview from './components/FormPreview'
import { LoginForm } from './components/auth/LoginForm'
import { RegisterForm } from './components/auth/RegisterForm'
import { Dashboard } from './components/Dashboard'

import { PlaceholdersAndVanishInput } from './components/ui/placeholders-and-vanish-input'
import { generateFormFromPrompt } from './utils/geminiApi'
import { sampleImages } from './data/sampleImages'
import { sampleVideos } from './data/sampleVideos'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

// Form Builder Wrapper Component
function FormBuilderApp() {
  const [mode, setMode] = useState('builder') // 'builder', 'preview', or 'processing'
  const [searchQuery, setSearchQuery] = useState('')
  const [showBuilder, setShowBuilder] = useState(false) // Track if user has started building
  const [formConfig, setFormConfig] = useState({
    backgroundMedia: null,
    selectedMediaData: null,
    questions: [],
    title: '',
    description: ''
  })

  const handleFormUpdate = (config) => {
    setFormConfig(config)
  }

  const handleModeSwitch = (newMode) => {
    setMode(newMode)
  }

  const handleGetStarted = () => {
    setShowBuilder(false) // Reset to show search input
  }

  const handleSearchSubmit = async (e) => {
    e.preventDefault()
    const input = e.target.querySelector('input')
    const query = input?.value || searchQuery
    if (query.trim()) {
      setSearchQuery(query)
      setMode('processing')

      try {
        // Call Gemini API to generate form
        const geminiResponse = await generateFormFromPrompt(query)
        console.log('Gemini API Response:', geminiResponse)

        // Convert Gemini response to our form format
        const generatedQuestions = geminiResponse.fields.map(field => ({
          id: field.id || Date.now() + Math.random(),
          question: field.question,
          type: field.type,
          placeholder: field.placeholder || '',
          options: field.options || []
        }))

        setFormConfig(prev => ({
          ...prev,
          questions: generatedQuestions,
          title: geminiResponse.title,
          description: geminiResponse.description
        }))

        setShowBuilder(true) // Show the full builder interface
        setMode('builder')
      } catch (error) {
        console.error('Error generating form:', error)
        // Show error message instead of fallback
        alert('Failed to generate form using AI. Please try again or create questions manually using the form builder.')
        setMode('builder')
        setShowBuilder(true)
      }
    }
  }



  if (mode === 'preview') {
    return (
      <FormPreview
        formConfig={formConfig}
        onModeSwitch={handleModeSwitch}
      />
    )
  }

  if (mode === 'processing') {
    return (
      <div className="min-h-screen">
        {/* Glassmorphism Navigation */}
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
          <nav
            className="flex w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-white/20 px-3 py-2.5 backdrop-blur-lg transition-colors duration-1000"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center ml-3">
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-semibold text-white hidden sm:block">
                  Artistic Forms
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-white/80">Processing...</div>
            </div>
          </nav>
        </div>

        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-semibold text-white mb-2">Creating your form...</h2>
            <p className="text-white/70">Using AI to analyze "{searchQuery}" and generate questions</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Glassmorphism Navigation */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
        <nav
          className="flex w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-white/20 px-3 py-2.5 backdrop-blur-lg transition-colors duration-1000"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          {/* Logo */}
          <div className="flex items-center ml-3">
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-semibold text-white hidden sm:block">
                Artistic Forms
              </h1>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-white/80 hover:text-white transition-colors">
              Features
            </a>
            <a href="#templates" className="text-sm text-white/80 hover:text-white transition-colors">
              Templates
            </a>
            <a href="#pricing" className="text-sm text-white/80 hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#docs" className="text-sm text-white/80 hover:text-white transition-colors">
              Docs
            </a>
          </div>

          {/* Mode Switcher & CTA */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-white/10 rounded-full p-1">
              <button
                onClick={() => handleModeSwitch('builder')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${mode === 'builder'
                  ? 'bg-white text-gray-900 shadow-lg'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
              >
                Builder
              </button>
              <button
                onClick={() => handleModeSwitch('preview')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${mode === 'preview'
                  ? 'bg-white text-gray-900 shadow-lg'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
              >
                Preview
              </button>
            </div>

            <button
              onClick={handleGetStarted}
              className="hidden sm:flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-sm"
            >
              Get Started
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white p-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="pt-20">
        {!showBuilder ? (
          // Show search input initially
          <div className="flex items-center justify-center min-h-[80vh]">
            <div className="w-full max-w-2xl mx-auto px-4">
              <div className="text-center mb-8">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                  What would you like to create?
                </h1>
                <p className="text-xl text-white/80 mb-8">
                  Describe your form and we'll help you build it
                </p>
              </div>

              <PlaceholdersAndVanishInput
                placeholders={[
                  "Create a contact form for my website",
                  "Build a survey for customer feedback",
                  "Make a registration form for events",
                  "Design a job application form",
                  "Create a newsletter signup form",
                  "Build a product feedback form"
                ]}
                onChange={(e) => setSearchQuery(e.target.value)}
                onSubmit={handleSearchSubmit}
              />
            </div>
          </div>
        ) : (
          // Show full builder interface after search
          <FormBuilder
            formConfig={formConfig}
            onFormUpdate={handleFormUpdate}
            sampleImages={sampleImages}
            sampleVideos={sampleVideos}
          />
        )}
      </div>
    </div>
  )
}

// Main App Component with Routing
function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/home" element={<FormBuilderApp />} />

        {/* Protected Routes - COMMENTED OUT FOR DEVELOPMENT */}
        {/* <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/builder"
          element={
            <ProtectedRoute>
              <FormBuilderApp />
            </ProtectedRoute>
          }
        /> */}

        {/* Development Routes - Direct access without authentication */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/builder" element={<FormBuilderApp />} />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/home" />} />
      </Routes>
    </Router>
  )
}

// Uncomment one of these to test individual pages:

// Test Login Page
// function App() {
//   return <LoginForm />
// }

// Test Register Page  
// function App() {
//   return <RegisterForm />
// }

// Test Dashboard Page
// function App() {
//   return <Dashboard />
// }

// Test Form Builder Page
// function App() {
//   return <FormBuilderApp />
// }

export default App