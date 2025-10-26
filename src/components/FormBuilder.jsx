import React, { useState } from 'react'
import { motion } from 'framer-motion'

const FormBuilder = ({ formConfig, onFormUpdate, sampleImages, sampleVideos }) => {
  const [backgroundMedia, setBackgroundMedia] = useState(formConfig.backgroundMedia)
  const [selectedMediaData, setSelectedMediaData] = useState(formConfig.selectedMediaData)
  const [questions, setQuestions] = useState(formConfig.questions || [])
  const [mediaType, setMediaType] = useState('image') // 'image' or 'video'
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
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Form Settings
            </h2>
            
            {/* Media Type Selector */}
            <div className="mb-4">
              <div className="flex space-x-4">
                <button
                  onClick={() => setMediaType('image')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    mediaType === 'image'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Images
                </button>
                <button
                  onClick={() => setMediaType('video')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    mediaType === 'video'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Videos
                </button>
              </div>
            </div>

            {/* Sample Media */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Choose Sample Background
              </label>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {(mediaType === 'image' ? sampleImages : sampleVideos).slice(0, 6).map((media) => (
                  <div
                    key={media.id}
                    onClick={() => handleSampleMediaSelect(media)}
                    className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                      backgroundMedia === media.url
                        ? 'border-blue-500 ring-2 ring-blue-200'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {media.type === 'video' ? (
                      <video
                        src={media.url}
                        className="w-full h-20 object-cover"
                        muted
                        loop
                        onMouseEnter={(e) => e.target.play()}
                        onMouseLeave={(e) => e.target.pause()}
                      />
                    ) : (
                      <img
                        src={media.url}
                        alt={media.name}
                        className="w-full h-20 object-cover"
                      />
                    )}
                    <div className="p-2 bg-white">
                      <p className="text-xs text-gray-600 truncate">{media.name}</p>
                      <p className="text-xs text-gray-400">
                        {media.width}×{media.height} {media.type === 'video' && '📹'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Media Upload */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Or Upload Custom {mediaType === 'image' ? 'Image' : 'Video'}
              </label>
              <input
                type="file"
                accept={mediaType === 'image' ? 'image/*' : 'video/*'}
                onChange={handleBackgroundUpload}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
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
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Add Question
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Question Text
                </label>
                <input
                  type="text"
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                  placeholder="Enter your question..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Question Type
                </label>
                <select
                  value={newQuestion.type}
                  onChange={(e) => setNewQuestion({...newQuestion, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="text">Text Input</option>
                  <option value="textarea">Textarea</option>
                  <option value="select">Dropdown</option>
                  <option value="radio">Radio Buttons</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Placeholder Text
                </label>
                <input
                  type="text"
                  value={newQuestion.placeholder}
                  onChange={(e) => setNewQuestion({...newQuestion, placeholder: e.target.value})}
                  placeholder="Enter placeholder text..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {(newQuestion.type === 'select' || newQuestion.type === 'radio') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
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
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        <button
                          onClick={() => {
                            const newOptions = (newQuestion.options || []).filter((_, idx) => idx !== index)
                            setNewQuestion({...newQuestion, options: newOptions})
                          }}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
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
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      + Add Option
                    </button>
                  </div>
                </div>
              )}

              <button
                onClick={addQuestion}
                className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Add Question
              </button>
            </div>
          </div>

          {/* Questions List */}
          {questions.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Questions ({questions.length})
              </h3>
              <div className="space-y-3">
                {questions.map((question, index) => (
                  <div key={question.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="text-sm text-gray-500">#{index + 1}</span>
                      <p className="font-medium text-gray-900">{question.question}</p>
                      <p className="text-sm text-gray-500 capitalize">{question.type}</p>
                    </div>
                    <button
                      onClick={() => removeQuestion(question.id)}
                      className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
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
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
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