import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, Save } from 'lucide-react'
import { RootState } from '../store/store'
import { updateResume } from '../store/slices/resumesSlice'
import { CITIES } from '../types'

const EditResume = () => {
  // Get resume ID from URL parameters
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { resumes } = useSelector((state: RootState) => state.resumes)
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    city: '',
    phone: '',
    experience: '',
    age: '',
    skills: '',
    about: ''
  })

  // Loading state
  const [isLoading, setIsLoading] = useState(true)

  // Load resume data when component mounts
  useEffect(() => {
    if (id) {
      const resume = resumes.find(resume => resume.id === id)
      if (resume) {
        setFormData({
          name: resume.name || '',
          profession: resume.profession || '',
          city: resume.city || '',
          phone: resume.phone || '',
          experience: resume.experience || '',
          age: resume.age ? resume.age.toString() : '',
          skills: resume.skills || '',
          about: resume.about || ''
        })
      }
      setIsLoading(false)
    }
  }, [id, resumes])

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!id) return

    // Create updated resume object
    const updatedResume = {
      id,
      name: formData.name,
      profession: formData.profession,
      city: formData.city,
      phone: formData.phone,
      experience: formData.experience,
      age: formData.age ? parseInt(formData.age) : undefined,
      skills: formData.skills,
      about: formData.about
    }

    // Dispatch update resume action
    dispatch(updateResume(updatedResume))
    navigate('/my-resumes')
  }

  // Show loading spinner while fetching resume data
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Загрузка...</p>
        </div>
      </div>
    )
  }

  // Show not found message if resume doesn't exist
  const resume = resumes.find(resume => resume.id === id)
  if (!resume) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Резюме не найдено</h1>
          <button
            onClick={() => navigate('/my-resumes')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Вернуться к резюме
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <button
              onClick={() => navigate('/my-resumes')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Вернуться к резюме
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Редактировать резюме</h1>
            <p className="text-gray-600 mt-2">Внесите изменения в ваше резюме</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Имя */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Имя *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            {/* Профессия */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Желаемая профессия *
              </label>
              <input
                type="text"
                name="profession"
                value={formData.profession}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            {/* Город */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Город *
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Выберите город</option>
                {CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Телефон */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Телефон *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            {/* Опыт работы */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Опыт работы
              </label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                placeholder="Например: 3 года"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Возраст */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Возраст
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Навыки */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Навыки *
              </label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                placeholder="Например: React, TypeScript, JavaScript"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            {/* О себе */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                О себе
              </label>
              <textarea
                name="about"
                value={formData.about}
                onChange={handleInputChange}
                rows={4}
                placeholder="Расскажите о себе, своих навыках и достижениях"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Кнопки */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/my-resumes')}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                <Save className="w-5 h-5" />
                Сохранить изменения
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditResume