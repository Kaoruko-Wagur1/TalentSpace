import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'
import { X, User, Phone, Mail, MessageSquare, Building2 } from 'lucide-react'
import { RootState } from '../store/store'
import { closeModal } from '../store/slices/uiSlice'

const Modal = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { isModalOpen, modalType, selectedJobId, selectedResumeId } = useSelector((state: RootState) => state.ui)
  const { jobs } = useSelector((state: RootState) => state.jobs)
  const { resumes } = useSelector((state: RootState) => state.resumes)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    company: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (modalType === 'application') {
        toast.success(t('modal.application.success'))
      } else {
        toast.success(t('modal.contact.success'))
      }
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        message: '',
        company: ''
      })
      
      // Close modal
      dispatch(closeModal())
      
    } catch (error) {
      toast.error('Произошла ошибка при отправке')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    dispatch(closeModal())
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      company: ''
    })
  }

  if (!isModalOpen) return null

  const job = selectedJobId ? jobs.find(j => j.id === selectedJobId) : null
  const resume = selectedResumeId ? resumes.find(r => r.id === selectedResumeId) : null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {modalType === 'application' ? t('modal.application.title') : t('modal.contact.title')}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Job/Resume Info */}
          {(job || resume) && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white">
                  {modalType === 'application' ? <Building2 className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {modalType === 'application' ? job?.title : `${resume?.name} ${resume?.surname}`}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {modalType === 'application' ? job?.company : resume?.profession}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {modalType === 'application' ? t('modal.application.name') : t('modal.contact.name')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={modalType === 'application' ? t('modal.application.namePlaceholder') : t('modal.contact.namePlaceholder')}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {modalType === 'application' ? t('modal.application.phone') : t('modal.contact.phone')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={modalType === 'application' ? t('modal.application.phonePlaceholder') : t('modal.contact.phonePlaceholder')}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {modalType === 'application' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('modal.application.email')}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t('modal.application.emailPlaceholder')}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {modalType === 'contact' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('modal.contact.company')}
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder={t('modal.contact.companyPlaceholder')}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {modalType === 'application' ? t('modal.application.message') : t('modal.contact.message')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={modalType === 'application' ? t('modal.application.messagePlaceholder') : t('modal.contact.messagePlaceholder')}
                  rows={4}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                {t('common.cancel')}
              </button>
          <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
                {isSubmitting ? 'Отправка...' : (modalType === 'application' ? t('modal.application.send') : t('modal.contact.send'))}
          </button>
        </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Modal

