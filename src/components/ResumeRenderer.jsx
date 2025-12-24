import React from 'react'
import { FileText, Mail, Phone, MapPin, Calendar, Building, GraduationCap, Star, Download, Eye } from 'lucide-react'

const ResumeRenderer = ({ resume, isProcessing, hasData }) => {
  if (!hasData) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Resume Preview
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Upload a resume and enter a job description to see the optimized version
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (isProcessing) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin-slow"></div>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Processing Resume
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Analyzing content and optimizing for ATS compatibility
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (!resume) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
            <FileText className="w-8 h-8 text-yellow-600" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Ready to Process
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Click "Process Resume" to generate the optimized version
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Optimized Resume
          </h2>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200 focus-ring rounded-lg">
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200 focus-ring rounded-lg">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Resume Content */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <div className="animate-fade-in space-y-6">
          {/* Contact Information */}
          <div className="text-center border-b border-gray-200 dark:border-gray-700 pb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {resume.name}
            </h1>
            <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <Mail className="w-4 h-4" />
                <span>{resume.email}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>{resume.phone}</span>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
              <Star className="w-5 h-5 mr-2 text-primary-600" />
              Professional Summary
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {resume.summary}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Building className="w-5 h-5 mr-2 text-primary-600" />
              Professional Experience
            </h2>
            <div className="space-y-4">
              {resume.experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-primary-200 dark:border-primary-800 pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                    {exp.company}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
              <Star className="w-5 h-5 mr-2 text-primary-600" />
              Skills & Technologies
            </h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 text-sm font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
              <GraduationCap className="w-5 h-5 mr-2 text-primary-600" />
              Education
            </h2>
            <div className="border-l-4 border-primary-200 dark:border-primary-800 pl-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {resume.education.degree}
              </h3>
              <p className="text-primary-600 dark:text-primary-400 font-medium">
                {resume.education.school}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                {resume.education.year}
              </p>
            </div>
          </div>

          {/* ATS Optimization Notice */}
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <Star className="w-3 h-3 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-green-900 dark:text-green-100">
                  ATS Optimized
                </h4>
                <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                  This resume has been optimized for Applicant Tracking Systems with improved keyword matching and formatting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeRenderer
