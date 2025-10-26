// formGenerator.js
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
if (!API_KEY) {
  throw new Error("❌ Missing GEMINI API key! Please define VITE_GEMINI_API_KEY in .env");
}

const genAI = new GoogleGenerativeAI(API_KEY);

// --- Helper functions ---
const generateTitleFromContext = (context) => {
  const lower = context.toLowerCase();
  if (lower.includes("contact")) return "Contact Form";
  if (lower.includes("survey") || lower.includes("feedback")) return "Survey Form";
  if (lower.includes("registration") || lower.includes("signup")) return "Registration Form";
  if (lower.includes("job") || lower.includes("application")) return "Job Application Form";
  if (lower.includes("newsletter")) return "Newsletter Signup";
  if (lower.includes("booking") || lower.includes("appointment")) return "Booking Form";
  return "Custom Form";
};

const mapFieldType = (fieldType) => {
  const typeMap = {
    text: "text",
    email: "email",
    number: "number",
    tel: "tel",
    textarea: "textarea",
    select: "select",
    radio: "radio",
    checkbox: "checkbox"
  };
  return typeMap[fieldType] || "text";
};

const generateOptionsFromExample = (exampleValue) => {
  if (typeof exampleValue === "string" && exampleValue.includes(",")) {
    return exampleValue.split(",").map((opt) => opt.trim());
  }
  return ["Option 1", "Option 2", "Option 3"];
};

// --- MAIN FUNCTION ---
export const generateFormFromPrompt = async (userPrompt) => {
  console.log("🚀 Calling Gemini API with prompt:", userPrompt);

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
    You are an AI assistant specialized in generating JSON-based web form definitions.

    TASK:
    Based on the given context, output a valid JSON array (no markdown or extra text).
    Each array element must be an object with:
    - "fieldName": readable label
    - "fieldType": one of ["text","email","number","tel","textarea","select","checkbox","radio"]
    - "exampleValue": realistic sample data or comma-separated options for select/checkbox fields

    CONTEXT: ${userPrompt}

    Output ONLY the JSON array, nothing else.
    Generate 8–10 meaningful fields relevant to the context.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    console.log("📥 Raw Gemini Response:", text);

    // --- Parse JSON safely ---
    let parsedFields = null;
    try {
      if (text.startsWith("[")) {
        parsedFields = JSON.parse(text);
      } else {
        const match = text.match(/\[[\s\S]*\]/);
        if (match) parsedFields = JSON.parse(match[0]);
      }
    } catch (err) {
      console.error("❌ JSON parsing failed:", err.message);
    }

    if (!parsedFields || !Array.isArray(parsedFields)) {
      throw new Error("No valid JSON array found in Gemini response");
    }

    // --- Map into frontend-friendly format ---
    const validFields = parsedFields.filter(
      (f) => f.fieldName && f.fieldType && f.exampleValue
    );

    const formResponse = {
      title: generateTitleFromContext(userPrompt),
      description: `Generated form based on: ${userPrompt}`,
      fields: validFields.map((field, idx) => ({
        id: Date.now() + idx,
        question: field.fieldName,
        type: mapFieldType(field.fieldType),
        placeholder: field.exampleValue,
        options:
          field.fieldType === "select" || field.fieldType === "checkbox" || field.fieldType === "radio"
            ? generateOptionsFromExample(field.exampleValue)
            : []
      }))
    };

    console.log("✅ Final Form Object:", formResponse);
    return formResponse;

  } catch (error) {
    console.error("💥 Gemini API error or fallback triggered:", error);
    return generateFallbackForm(userPrompt);
  }
};

// --- FALLBACK FORM (if Gemini fails) ---
const generateFallbackForm = (userPrompt) => {
  const lower = userPrompt.toLowerCase();

  if (lower.includes("contact")) {
    return {
      title: "Contact Form",
      description: `Fallback contact form based on: ${userPrompt}`,
      fields: [
        { id: Date.now() + 1, question: "Full Name", type: "text", placeholder: "John Smith" },
        { id: Date.now() + 2, question: "Email Address", type: "email", placeholder: "john@example.com" },
        { id: Date.now() + 3, question: "Phone Number", type: "tel", placeholder: "+1 (555) 123-4567" },
        { id: Date.now() + 4, question: "Message", type: "textarea", placeholder: "How can we help you?" }
      ]
    };
  }

  // Generic fallback
  return {
    title: "Custom Form",
    description: `Fallback form based on: ${userPrompt}`,
    fields: [
      { id: Date.now() + 1, question: "Name", type: "text", placeholder: "Enter your name" },
      { id: Date.now() + 2, question: "Email", type: "email", placeholder: "Enter your email" },
      { id: Date.now() + 3, question: "Details", type: "textarea", placeholder: "Tell us more…" }
    ]
  };
};
