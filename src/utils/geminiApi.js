import { GoogleGenerativeAI } from '@google/generative-ai'

const API_KEY = process.env.VITE_GEMINI_API_KEY || 'your-api-key-here'
const genAI = new GoogleGenerativeAI(API_KEY)

// Helper function to generate form title from context
const generateTitleFromContext = (context) => {
  const lowerContext = context.toLowerCase()
  if (lowerContext.includes('contact')) return 'Contact Form'
  if (lowerContext.includes('survey') || lowerContext.includes('feedback')) return 'Survey Form'
  if (lowerContext.includes('registration') || lowerContext.includes('signup')) return 'Registration Form'
  if (lowerContext.includes('job') || lowerContext.includes('application')) return 'Job Application Form'
  if (lowerContext.includes('newsletter')) return 'Newsletter Signup'
  if (lowerContext.includes('booking') || lowerContext.includes('appointment')) return 'Booking Form'
  return 'Custom Form'
}

// Helper function to map field types to our supported types
const mapFieldType = (fieldType) => {
  const typeMap = {
    'text': 'text',
    'email': 'text',
    'number': 'text',
    'tel': 'text',
    'url': 'text',
    'textarea': 'textarea',
    'date': 'text',
    'select': 'select',
    'radio': 'radio',
    'checkbox': 'radio'
  }
  return typeMap[fieldType] || 'text'
}

// Helper function to generate options from example values for select fields
const generateOptionsFromExample = (exampleValue) => {
  // This is a simple implementation - you could make it more sophisticated
  if (typeof exampleValue === 'string' && exampleValue.includes(',')) {
    return exampleValue.split(',').map(option => option.trim())
  }
  // Default options for select fields
  return ['Option 1', 'Option 2', 'Option 3']
}

export const generateFormFromPrompt = async (userPrompt) => {
  console.log('🚀 Starting Gemini API call with prompt:', userPrompt)
  
  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.7, // Add some randomness to avoid identical responses
        topK: 40,
        topP: 0.95,
      }
    })

    const prompt = `You are an AI assistant specialized in generating web form structures. Your task is to create a list of relevant form fields based on a given context. You MUST return your response as a valid JSON array. Each object in the array should represent a single form field and must contain the following three keys:

1. fieldName: A human-readable string for the form label (e.g., "Full Name").
2. fieldType: A suggested HTML input type (e.g., "text", "email", "number", "textarea", "date", "select").
3. exampleValue: A realistic, high-quality example of data a user might enter.

Do not add any introductory text, explanation, or markdown formatting around the JSON response.

Form Context: "${userPrompt}"

Generate 3-6 relevant form fields based on the context above. Return only the JSON array.`

    console.log('📤 Sending prompt to Gemini API...')
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    console.log('📥 Raw Gemini Response:', text)
    console.log('📏 Response length:', text.length)
    
    // Clean the response text
    const cleanedText = text.trim()
    
    // Try multiple approaches to extract JSON
    let parsedFields = null
    
    // Approach 1: Direct JSON parse if it starts with [
    if (cleanedText.startsWith('[')) {
      try {
        parsedFields = JSON.parse(cleanedText)
        console.log('✅ Direct JSON parse successful')
      } catch (e) {
        console.log('❌ Direct JSON parse failed:', e.message)
      }
    }
    
    // Approach 2: Extract JSON array with regex
    if (!parsedFields) {
      const jsonMatch = cleanedText.match(/\[[\s\S]*\]/g)
      if (jsonMatch && jsonMatch.length > 0) {
        try {
          // Take the last match in case there are multiple
          const jsonStr = jsonMatch[jsonMatch.length - 1]
          parsedFields = JSON.parse(jsonStr)
          console.log('✅ Regex JSON parse successful')
        } catch (e) {
          console.log('❌ Regex JSON parse failed:', e.message)
        }
      }
    }
    
    // Approach 3: Try to find JSON between code blocks
    if (!parsedFields) {
      const codeBlockMatch = cleanedText.match(/```(?:json)?\s*(\[[\s\S]*?\])\s*```/i)
      if (codeBlockMatch) {
        try {
          parsedFields = JSON.parse(codeBlockMatch[1])
          console.log('✅ Code block JSON parse successful')
        } catch (e) {
          console.log('❌ Code block JSON parse failed:', e.message)
        }
      }
    }
    
    if (parsedFields && Array.isArray(parsedFields)) {
      console.log('🎉 Successfully parsed fields:', parsedFields)
      
      // Validate that each field has required properties
      const validFields = parsedFields.filter(field => 
        field.fieldName && field.fieldType && field.exampleValue
      )
      
      if (validFields.length === 0) {
        throw new Error('No valid fields found in response')
      }
      
      // Convert the new format to our expected format
      const formResponse = {
        title: generateTitleFromContext(userPrompt),
        description: `Generated form based on: ${userPrompt}`,
        fields: validFields.map((field, index) => ({
          id: Date.now() + index, // Use timestamp to ensure uniqueness
          question: field.fieldName,
          type: mapFieldType(field.fieldType),
          placeholder: field.exampleValue,
          options: field.fieldType === 'select' ? generateOptionsFromExample(field.exampleValue) : []
        }))
      }
      
      console.log('🏗️ Final form response:', formResponse)
      return formResponse
    } else {
      throw new Error('No valid JSON array found in response')
    }
    
  } catch (error) {
    console.error('💥 Error calling Gemini API:', error)
    console.log('🔄 Using fallback response for prompt:', userPrompt)
    
    // Dynamic fallback based on user prompt
    return generateFallbackForm(userPrompt)
  }
}

// Enhanced fallback function
const generateFallbackForm = (userPrompt) => {
  const lowerPrompt = userPrompt.toLowerCase()
  
  if (lowerPrompt.includes('contact')) {
    return {
      title: "Contact Form",
      description: `Contact form based on: ${userPrompt}`,
      fields: [
        { id: Date.now() + 1, question: "Full Name", type: "text", placeholder: "John Smith" },
        { id: Date.now() + 2, question: "Email Address", type: "text", placeholder: "john@example.com" },
        { id: Date.now() + 3, question: "Phone Number", type: "text", placeholder: "+1 (555) 123-4567" },
        { id: Date.now() + 4, question: "Message", type: "textarea", placeholder: "How can we help you?" }
      ]
    }
  } else if (lowerPrompt.includes('survey') || lowerPrompt.includes('feedback')) {
    return {
      title: "Survey Form",
      description: `Survey form based on: ${userPrompt}`,
      fields: [
        { id: Date.now() + 1, question: "How would you rate our service?", type: "radio", options: ["Excellent", "Good", "Average", "Poor"] },
        { id: Date.now() + 2, question: "What can we improve?", type: "textarea", placeholder: "Your suggestions..." },
        { id: Date.now() + 3, question: "Would you recommend us?", type: "radio", options: ["Yes", "No", "Maybe"] }
      ]
    }
  } else if (lowerPrompt.includes('job') || lowerPrompt.includes('application')) {
    return {
      title: "Job Application Form",
      description: `Job application form based on: ${userPrompt}`,
      fields: [
        { id: Date.now() + 1, question: "Full Name", type: "text", placeholder: "Jane Doe" },
        { id: Date.now() + 2, question: "Email Address", type: "text", placeholder: "jane@example.com" },
        { id: Date.now() + 3, question: "Position Applied For", type: "text", placeholder: "Software Developer" },
        { id: Date.now() + 4, question: "Years of Experience", type: "text", placeholder: "5 years" },
        { id: Date.now() + 5, question: "Cover Letter", type: "textarea", placeholder: "Tell us why you're perfect for this role..." }
      ]
    }
  } else if (lowerPrompt.includes('robotics') || lowerPrompt.includes('club') || lowerPrompt.includes('student')) {
    return {
      title: "Robotics Club Application",
      description: `Robotics club application based on: ${userPrompt}`,
      fields: [
        { id: Date.now() + 1, question: "Full Name", type: "text", placeholder: "Alex Johnson" },
        { id: Date.now() + 2, question: "Email Address", type: "text", placeholder: "alex@university.edu" },
        { id: Date.now() + 3, question: "Branch/Major", type: "text", placeholder: "Computer Science" },
        { id: Date.now() + 4, question: "Why do you want to join the robotics club?", type: "textarea", placeholder: "I'm passionate about robotics because..." },
        { id: Date.now() + 5, question: "What interests you about robotics?", type: "textarea", placeholder: "The combination of programming and hardware..." },
        { id: Date.now() + 6, question: "Relevant Experience (if any)", type: "textarea", placeholder: "Arduino projects, programming languages, competitions..." }
      ]
    }
  } else {
    return {
      title: "Custom Form",
      description: `Custom form based on: ${userPrompt}`,
      fields: [
        { id: Date.now() + 1, question: "Name", type: "text", placeholder: "Enter your name" },
        { id: Date.now() + 2, question: "Email", type: "text", placeholder: "Enter your email" },
        { id: Date.now() + 3, question: "Details", type: "textarea", placeholder: "Tell us more..." }
      ]
    }
  }
}