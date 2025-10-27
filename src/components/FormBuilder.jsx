import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const FormBuilder = ({ formConfig, onFormUpdate, sampleImages, sampleVideos }) => {
  const [backgroundMedia, setBackgroundMedia] = useState(formConfig.backgroundMedia)
  const [selectedMediaData, setSelectedMediaData] = useState(formConfig.selectedMediaData)
  const [questions, setQuestions] = useState(formConfig.questions || [])

  const [newQuestion, setNewQuestion] = useState({
    id: Date.now(),
    question: '',
    type: 'text',
    placeholder: '',
    options: []
  })

  const handleBackgroundUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      const isVideo = file.type.startsWith('video/')
      
      if (isVideo) {
        const video = document.createElement('video')
        video.onloadedmetadata = () => {
          const mediaData = {
            url: url,
            width: video.videoWidth,
            height: video.videoHeight,
            name: file.name,
            type: 'video'
          }
          setBackgroundMedia(url)
          setSelectedMediaData(mediaData)
          updateForm({ backgroundMedia: url, selectedMediaData: mediaData, questions })
        }
        video.src = url
      } else {
        const img = new Image()
        img.onload = () => {
          const mediaData = {
            url: url,
            width: img.naturalWidth,
            height: img.naturalHeight,
            name: file.name,
            type: 'image'
          }
          setBackgroundMedia(url)
          setSelectedMediaData(mediaData)
          updateForm({ backgroundMedia: url, selectedMediaData: mediaData, questions })
        }
        img.src = url
      }
    }
  }

  const updateForm = (config) => {
    onFormUpdate(config)
  }

  const handleSampleMediaSelect = (mediaData) => {
    setBackgroundMedia(mediaData.url)
    setSelectedMediaData(mediaData)
    updateForm({ backgroundMedia: mediaData.url, selectedMediaData: mediaData, questions })
  }

  const addQuestion = () => {
    if (newQuestion.question.trim()) {
      const updatedQuestions = [...questions, { ...newQuestion, id: Date.now() }]
      setQuestions(updatedQuestions)
      updateForm({ backgroundMedia, selectedMediaData, questions: updatedQuestions })
      setNewQuestion({
        id: Date.now(),
        question: '',
        type: 'text',
        placeholder: '',
        options: []
      })
    }
  }

  const removeQuestion = (id) => {
    const updatedQuestions = questions.filter(q => q.id !== id)
    setQuestions(updatedQuestions)
    updateForm({ backgroundMedia, selectedMediaData, questions: updatedQuestions })
  }

  const updateQuestion = (id, field, value) => {
    const updatedQuestions = questions.map(q => 
      q.id === id ? { ...q, [field]: value } : q
    )
    setQuestions(updatedQuestions)
    updateForm({ backgroundMedia, selectedMediaData, questions: updatedQuestions })
  }

  const addOption = (questionId) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId 
        ? { ...q, options: [...(q.options || []), ''] }
        : q
    )
    setQuestions(updatedQuestions)
    updateForm({ backgroundMedia, selectedMediaData, questions: updatedQuestions })
  }

  const updateOption = (questionId, optionIndex, value) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId 
        ? { 
            ...q, 
            options: q.options.map((opt, idx) => idx === optionIndex ? value : opt)
          }
        : q
    )
    setQuestions(updatedQuestions)
    updateForm({ backgroundMedia, selectedMediaData, questions: updatedQuestions })
  }

  const removeOption = (questionId, optionIndex) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId 
        ? { 
            ...q, 
            options: q.options.filter((_, idx) => idx !== optionIndex)
          }
        : q
    )
    setQuestions(updatedQuestions)
    updateForm({ backgroundMedia, selectedMediaData, questions: updatedQuestions })
  }

  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Builder Panel */}
        <div className="space-y-6">
          <div 
            className="rounded-xl p-6 backdrop-blur-lg border border-white/20 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h2 className="text-lg font-semibold text-white mb-4">
              Form Settings
            </h2>
            
            {/* Media Carousel */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-3">
                Choose Background Media
              </label>
              <Carousel className="w-full max-w-full">
                <CarouselContent className="-ml-2 md:-ml-4">
                  {[...sampleImages, ...sampleVideos].map((media) => (
                    <CarouselItem key={media.id} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3">
                      <div className="p-1">
                        <Card 
                          className={`cursor-pointer transition-all duration-300 overflow-hidden ${
                            backgroundMedia === media.url
                              ? 'ring-2 ring-white/60 border-white/60'
                              : 'border-white/20 hover:border-white/40'
                          }`}
                          onClick={() => handleSampleMediaSelect(media)}
                          style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
                            backdropFilter: 'blur(10px)',
                            border: backgroundMedia === media.url ? '2px solid rgba(255, 255, 255, 0.6)' : '1px solid rgba(255, 255, 255, 0.2)'
                          }}
                        >
                          <CardContent className="p-0">
                            <div className="aspect-[4/3] relative overflow-hidden rounded-lg">
                              {media.type === 'video' ? (
                                <video
                                  src={media.url}
                                  className="w-full h-full object-cover"
                                  muted
                                  loop
                                  onMouseEnter={(e) => e.target.play()}
                                  onMouseLeave={(e) => e.target.pause()}
                                />
                              ) : (
                                <img
                                  src={media.url}
                                  alt={media.name}
                                  className="w-full h-full object-cover"
                                />
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>

            {/* Custom Media Upload */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Or Upload Custom Media
              </label>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleBackgroundUpload}
                className="block w-full text-sm text-white/80 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:text-white transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              />
              {backgroundMedia && selectedMediaData && (
                <div className="mt-3">
                  {selectedMediaData.type === 'video' ? (
                    <video
                      src={backgroundMedia}
                      className="w-full h-32 object-cover rounded-lg"
                      muted
                      loop
                      autoPlay
                    />
                  ) : (
                    <img
                      src={backgroundMedia}
                      alt="Background preview"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Dimensions: {selectedMediaData.width}×{selectedMediaData.height}px
                    {selectedMediaData.type === 'video' && ' (Video)'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Add Question */}
          <div 
            className="rounded-xl p-6 backdrop-blur-lg border border-white/20 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              Add Question
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-1">
                  Question Text
                </label>
                <input
                  type="text"
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                  placeholder="Enter your question..."
                  className="w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-white/30 focus:border-white/40 outline-none transition-all duration-300 placeholder-white/60 text-white"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-1">
                  Question Type
                </label>
                <select
                  value={newQuestion.type}
                  onChange={(e) => setNewQuestion({...newQuestion, type: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-white/30 focus:border-white/40 outline-none transition-all duration-300 text-white"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <option value="text">Text Input</option>
                  <option value="textarea">Textarea</option>
                  <option value="select">Dropdown</option>
                  <option value="radio">Radio Buttons</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-1">
                  Placeholder Text
                </label>
                <input
                  type="text"
                  value={newQuestion.placeholder}
                  onChange={(e) => setNewQuestion({...newQuestion, placeholder: e.target.value})}
                  placeholder="Enter placeholder text..."
                  className="w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-white/30 focus:border-white/40 outline-none transition-all duration-300 placeholder-white/60 text-white"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                />
              </div>

              {(newQuestion.type === 'select' || newQuestion.type === 'radio') && (
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1">
                    Options
                  </label>
                  <div className="space-y-2">
                    {(newQuestion.options || []).map((option, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...(newQuestion.options || [])]
                            newOptions[index] = e.target.value
                            setNewQuestion({...newQuestion, options: newOptions})
                          }}
                          placeholder={`Option ${index + 1}`}
                          className="flex-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-white/30 focus:border-white/40 outline-none transition-all duration-300 placeholder-white/60 text-white"
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.15)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)'
                          }}
                        />
                        <button
                          onClick={() => {
                            const newOptions = (newQuestion.options || []).filter((_, idx) => idx !== index)
                            setNewQuestion({...newQuestion, options: newOptions})
                          }}
                          className="px-3 py-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => setNewQuestion({
                        ...newQuestion, 
                        options: [...(newQuestion.options || []), '']
                      })}
                      className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                    >
                      + Add Option
                    </button>
                  </div>
                </div>
              )}

              <button
                onClick={addQuestion}
                className="w-full py-2 px-4 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(255, 255, 255, 0.1) 100%)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)'
                }}
              >
                Add Question
              </button>
            </div>
          </div>

          {/* Questions List */}
          {questions.length > 0 && (
            <div 
              className="rounded-xl p-6 backdrop-blur-lg border border-white/20 shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
              }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Questions ({questions.length})
              </h3>
              <div className="space-y-3">
                {questions.map((question, index) => (
                  <div 
                    key={question.id} 
                    className="flex items-center justify-between p-3 rounded-lg"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <div>
                      <span className="text-sm text-white/60">#{index + 1}</span>
                      <p className="font-medium text-white">{question.question}</p>
                      <p className="text-sm text-white/60 capitalize">{question.type}</p>
                    </div>
                    <button
                      onClick={() => removeQuestion(question.id)}
                      className="text-red-400 hover:bg-red-500/20 p-2 rounded-lg transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-6">
          <div 
            className="rounded-xl p-6 backdrop-blur-lg border border-white/20 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              Live Preview
            </h3>
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 min-h-[400px]">
              {backgroundMedia ? (
                <div className="relative w-full h-96 rounded-lg overflow-hidden">
                  {selectedMediaData?.type === 'video' ? (
                    <video
                      src={backgroundMedia}
                      className="absolute inset-0 w-full h-full object-cover"
                      muted
                      loop
                      autoPlay
                    />
                  ) : (
                    <div 
                      className="absolute inset-0 w-full h-full"
                      style={{
                        backgroundImage: `url(${backgroundMedia})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />
                  )}
                  {questions.length > 0 ? (
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md w-full">
                        <h4 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                          {questions[0].question}
                        </h4>
                        <input
                          type="text"
                          placeholder={questions[0].placeholder || "Enter your answer..."}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-4"
                          disabled
                        />
                        <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-medium">
                          Next
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-white text-lg font-medium bg-black/50 px-4 py-2 rounded-lg">
                        Add questions to see preview
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-96 text-gray-500">
                  <div className="text-center">
                    <p className="text-lg mb-2">No background media selected</p>
                    <p className="text-sm">Choose an image or video to see the preview</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FormBuilder