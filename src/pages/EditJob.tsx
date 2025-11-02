import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, Save, X } from 'lucide-react'
import { RootState } from '../store/store'
import { updateJob } from '../store/slices/jobsSlice'
import { CITIES } from '../types'

const EditJob = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { jobs } = useSelector((state: RootState) => state.jobs)
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    city: '',
    salary: '',
    company: '',
    type: 'Full Time',
    employerName: '',
    employerPhone: '',
    requirements: '',
    responsibilities: '',
    conditions: ''
  })

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (id) {
      const job = jobs.find(job => job.id === id)
      if (job) {
        setFormData({
          title: job.title,
          category: job.category,
          description: job.description,
          city: job.city,
          salary: job.salary,
          company: job.company || '',
          type: job.type || 'Full Time',
          employerName: job.employerName || '',
          employerPhone: job.employerPhone || '',
          requirements: job.requirements?.join('\n') || '',
          responsibilities: job.responsibilities?.join('\n') || '',
          conditions: job.conditions?.join('\n') || ''
        })
      }
      setIsLoading(false)
    }
  }, [id, jobs])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!id) return

    const updatedJob = {
      id,
      title: formData.title,
      category: formData.category,
      description: formData.description,
      city: formData.city,
      salary: formData.salary,
      company: formData.company,
      type: formData.type,
      employerName: formData.employerName,
      employerPhone: formData.employerPhone,
      requirements: formData.requirements.split('\n').filter(req => req.trim()),
      responsibilities: formData.responsibilities.split('\n').filter(resp => resp.trim()),
      conditions: formData.conditions.split('\n').filter(cond => cond.trim()),
      postedAt: 'Обновлено только что'
    }

    dispatch(updateJob(updatedJob))
    navigate('/my-jobs')
  }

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

  const job = jobs.find(job => job.id === id)
  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Вакансия не найдена</h1>
          <button
            onClick={() => navigate('/my-jobs')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Вернуться к вакансиям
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
              onClick={() => navigate('/my-jobs')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Вернуться к вакансиям
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Редактировать вакансию</h1>
            <p className="text-gray-600 mt-2">Внесите изменения в вашу вакансию</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Название вакансии */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название вакансии *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Категория */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Категория *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                >
                  <option value="">Выберите категорию</option>
                  <option value="IT">IT</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Finance">Finance</option>
                  <option value="Management">Management</option>
                  <option value="Analytics">Analytics</option>
                </select>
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

              {/* Зарплата */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Зарплата *
                </label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInputChange}
                  placeholder="Например: 80000-120000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Компания */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Компания
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Тип занятости */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Тип занятости
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="Full Time">Полная занятость</option>
                  <option value="Part Time">Частичная занятость</option>
                  <option value="Remote">Удаленно</option>
                  <option value="Contract">Контракт</option>
                </select>
              </div>

              {/* Имя работодателя */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Имя работодателя
                </label>
                <input
                  type="text"
                  name="employerName"
                  value={formData.employerName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Телефон работодателя */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Телефон работодателя
                </label>
                <input
                  type="text"
                  name="employerPhone"
                  value={formData.employerPhone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Описание */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Описание вакансии *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                required
              />
            </div>

            {/* Требования */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Требования (каждое с новой строки)
              </label>
              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleInputChange}
                rows={3}
                placeholder="Опыт работы 3+ года&#10;Знание React&#10;Опыт с TypeScript"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Обязанности */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Обязанности (каждое с новой строки)
              </label>
              <textarea
                name="responsibilities"
                value={formData.responsibilities}
                onChange={handleInputChange}
                rows={3}
                placeholder="Разработка веб-приложений&#10;Участие в код-ревью&#10;Совместная работа с командой"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Условия */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Условия работы (каждое с новой строки)
              </label>
              <textarea
                name="conditions"
                value={formData.conditions}
                onChange={handleInputChange}
                rows={3}
                placeholder="Конкурентная зарплата&#10;Гибкий график&#10;Медицинская страховка"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Кнопки */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/my-jobs')}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                <X className="w-5 h-5" />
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

export default EditJob










