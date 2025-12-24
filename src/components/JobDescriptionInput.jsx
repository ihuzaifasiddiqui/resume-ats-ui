import React from 'react'
import { FileText, AlertCircle } from 'lucide-react'

const JobDescriptionInput = ({ value, onChange, isProcessing }) => {
  const maxLength = 2000
  const charCount = value.length
  const isOverLimit = charCount > maxLength

  return (
    <div className="space-y-4">
      {/* Textarea */}
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the job description here to optimize your resume for this specific position. Include key requirements, responsibilities, and preferred qualifications..."
          disabled={isProcessing}
          className={`w-full h-48 px-4 py-3 border rounded-lg resize-none transition-all duration-200 focus-ring scrollbar-thin ${
            isOverLimit
              ? 'border-red-300 dark:border-red-600 focus:border-red-500 dark:focus:border-red-500'
              : 'border-gray-300 dark:border-gray-600 focus:border-primary-500 dark:focus:border-primary-500'
          } ${
            isProcessing
              ? 'bg-gray-50 dark:bg-gray-700 cursor-not-allowed'
              : 'bg-white dark:bg-gray-800'
          } text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400`}
        />
        
        {/* Character Counter */}
        <div className="absolute bottom-2 right-2 flex items-center space-x-2">
          {isOverLimit && (
            <AlertCircle className="w-4 h-4 text-red-500" />
          )}
          <span
            className={`text-xs font-medium ${
              isOverLimit
                ? 'text-red-600 dark:text-red-400'
                : charCount > maxLength * 0.8
                ? 'text-yellow-600 dark:text-yellow-400'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {charCount}/{maxLength}
          </span>
        </div>
      </div>

      {/* Help Text */}
      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
        <p>
          <strong>Tips for better results:</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Include specific job requirements and qualifications</li>
          <li>Mention key technologies, tools, or certifications</li>
          <li>Add company values or culture information if available</li>
          <li>Include any specific project types or industry focus</li>
        </ul>
      </div>

      {/* Processing State */}
      {isProcessing && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 animate-pulse-slow">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin-slow"></div>
            <span className="text-sm text-blue-900 dark:text-blue-100">
              Analyzing job description...
            </span>
          </div>
        </div>
      )}

      {/* Error State */}
      {isOverLimit && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 animate-slide-up">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-sm text-red-800 dark:text-red-200">
              Job description is too long. Please keep it under {maxLength} characters.
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default JobDescriptionInput
