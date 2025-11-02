import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Job } from '../../types'
import { getAverageSalary, CITIES, PROFESSIONS } from '../../types'

// Define the structure of the jobs state
interface JobsState {
  jobs: Job[]
  filteredJobs: Job[]
  filters: {
    search: string
    city: string
    category: string
    salaryFrom: number | null
    salaryTo: number | null
  }
}

// Generate mock job data
const generateJobs = (): Job[] => {
  const jobs: Job[] = []
  // Sample company names for job listings
  const companies = [
    'TechCorp', 'DesignStudio', 'SalesPro', 'DevMasters', 'MarketingHub', 'DataCorp',
    'ProjectCorp', 'QualityAssurance', 'DevOpsCorp', 'CreativeAgency', 'WebStudio',
    'DigitalAgency', 'StartupInc', 'BigCorp', 'InnovationLab', 'FutureTech',
    'SmartSolutions', 'NextGen', 'ProTeam', 'EliteGroup', 'MegaCorp', 'SuperTech'
  ]
  
  // Job categories
  const categories = ['IT', 'Design', 'Marketing', 'Sales', 'Finance', 'Management', 'Analytics']
  // Experience levels
  const levels = ['Junior', 'Middle', 'Senior']
  // Employment types
  const types = ['Full Time', 'Part Time', 'Remote', 'Contract']
  
  let id = 1
  
  // Generate jobs for each city and category combination
  CITIES.forEach(city => {
    categories.forEach(category => {
      // Random number of jobs per category
      const numJobs = Math.floor(Math.random() * 15) + 5
      
      for (let i = 0; i < numJobs; i++) {
        // Randomly select profession, level, company, and type
        const profession = PROFESSIONS[Math.floor(Math.random() * PROFESSIONS.length)]
        const level = levels[Math.floor(Math.random() * levels.length)]
        const company = companies[Math.floor(Math.random() * companies.length)]
        const type = types[Math.floor(Math.random() * types.length)]
        
        // Get salary range based on city and category
        const salaryRange = getAverageSalary(city, category)
        
        // Adjust salary based on experience level
        let levelMultiplier = 1
        if (level === 'Junior') levelMultiplier = 0.6 + Math.random() * 0.3
        else if (level === 'Middle') levelMultiplier = 0.8 + Math.random() * 0.4
        else if (level === 'Senior') levelMultiplier = 1.1 + Math.random() * 0.4
        
        // Add some randomness to salary
        const randomFactor = 0.8 + Math.random() * 0.4
        
        // Round salary to nearest 5000
        const minSalary = Math.round((salaryRange.min * levelMultiplier * randomFactor) / 5000) * 5000
        const maxSalary = Math.round((salaryRange.max * levelMultiplier * randomFactor) / 5000) * 5000
        
        const salary = `${minSalary}-${maxSalary}`
        
        // Create job object with Russian content
        jobs.push({
          id: id.toString(),
          title: profession,
          category: category,
          description: `Мы ищем талантливого ${profession} для присоединения к нашей команде. Вы будете работать над интересными проектами и иметь возможность развивать свою карьеру.`,
          city: city,
          salary: salary,
          level: level,
          company: company,
          type: type,
          employerName: `HR Менеджер`,
          employerPhone: `+996 ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 90) + 10}`,
          postedAt: `${Math.floor(Math.random() * 7) + 1} дней назад`,
          requirements: [
            `Опыт работы с технологиями ${category.toLowerCase()}`,
            'Отличные коммуникативные навыки',
            'Умение работать в команде',
            'Навыки решения проблем'
          ],
          responsibilities: [
            'Разработка и поддержка приложений',
            'Сотрудничество с членами команды',
            'Участие в код-ревью',
            'Следить за последними технологиями'
          ],
          conditions: [
            'Конкурентная зарплата',
            'Гибкий график работы',
            'Возможности профессионального развития',
            'Медицинская страховка',
            'Современная офисная среда'
          ]
        })
        
        id++
      }
    })
  })
  
  return jobs
}

// Load user-created jobs from localStorage
const loadJobsFromStorage = (): Job[] => {
  try {
    const savedJobs = localStorage.getItem('userJobs')
    if (savedJobs) {
      return JSON.parse(savedJobs)
    }
  } catch (error) {
    console.warn('Failed to load jobs from localStorage:', error)
  }
  return []
}

// Load generated jobs from localStorage or generate new ones
const loadOrCreateJobs = (): Job[] => {
  try {
    // Check if we have persisted generated jobs
    const persistedJobs = localStorage.getItem('generatedJobs')
    if (persistedJobs) {
      // Parse and return persisted jobs
      const parsedJobs = JSON.parse(persistedJobs)
      // Only return if it's a valid array
      if (Array.isArray(parsedJobs)) {
        return parsedJobs
      }
    }
    
    // Generate new jobs if none persisted
    const newJobs = generateJobs()
    
    // Save generated jobs to localStorage for consistency
    localStorage.setItem('generatedJobs', JSON.stringify(newJobs))
    
    return newJobs
  } catch (error) {
    console.warn('Failed to load or generate jobs:', error)
    // Fallback to generating new jobs
    return generateJobs()
  }
}

// Clear persisted jobs from localStorage
export const clearPersistedJobs = () => {
  localStorage.removeItem('generatedJobs')
}

// Initial state with generated jobs and user jobs from localStorage
const initialState: JobsState = {
  jobs: [...loadOrCreateJobs(), ...loadJobsFromStorage()],
  filteredJobs: [],
  filters: {
    search: '',
    city: '',
    category: '',
    salaryFrom: null,
    salaryTo: null
  }
}

// Create jobs slice with reducers
const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    // Add a new job
    addJob: (state, action: PayloadAction<Job>) => {
      const newJob = { ...action.payload, id: `user_${Date.now()}` }
      state.jobs.push(newJob)
      state.filteredJobs = state.jobs
      
      // Save user jobs to localStorage
      const userJobs = state.jobs.filter(job => job.id.startsWith('user_'))
      localStorage.setItem('userJobs', JSON.stringify(userJobs))
    },
    // Update an existing job
    updateJob: (state, action: PayloadAction<Job>) => {
      const index = state.jobs.findIndex(job => job.id === action.payload.id)
      if (index !== -1) {
        state.jobs[index] = action.payload
        state.filteredJobs = state.jobs
        
        // Save user jobs to localStorage
        const userJobs = state.jobs.filter(job => job.id.startsWith('user_'))
        localStorage.setItem('userJobs', JSON.stringify(userJobs))
      }
    },
    // Delete a job
    deleteJob: (state, action: PayloadAction<string>) => {
      state.jobs = state.jobs.filter(job => job.id !== action.payload)
      state.filteredJobs = state.jobs
      
      // Save user jobs to localStorage
      const userJobs = state.jobs.filter(job => job.id.startsWith('user_'))
      localStorage.setItem('userJobs', JSON.stringify(userJobs))
    },
    // Set filter values
    setFilters: (state, action: PayloadAction<Partial<JobsState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    // Apply filters to jobs
    applyFilters: (state) => {
      let filtered = [...state.jobs]
      
      // Filter by search term
      if (state.filters.search) {
        filtered = filtered.filter(job => 
          job.title.toLowerCase().includes(state.filters.search.toLowerCase()) ||
          job.description.toLowerCase().includes(state.filters.search.toLowerCase())
        )
      }
      
      // Filter by city
      if (state.filters.city) {
        filtered = filtered.filter(job => job.city === state.filters.city)
      }
      
      // Filter by category
      if (state.filters.category) {
        filtered = filtered.filter(job => job.category === state.filters.category)
      }
      
      // Filter by minimum salary
      if (state.filters.salaryFrom) {
        filtered = filtered.filter(job => {
          const salary = parseInt(job.salary.split('-')[0])
          return salary >= state.filters.salaryFrom!
        })
      }
      
      // Filter by maximum salary
      if (state.filters.salaryTo) {
        filtered = filtered.filter(job => {
          const salary = parseInt(job.salary.split('-')[0])
          return salary <= state.filters.salaryTo!
        })
      }
      
      state.filteredJobs = filtered
    },
    // Reset all filters
    resetFilters: (state) => {
      state.filters = {
        search: '',
        city: '',
        category: '',
        salaryFrom: null,
        salaryTo: null
      }
      state.filteredJobs = state.jobs
    }
  }
})

// Export actions and reducer
export const { addJob, updateJob, deleteJob, setFilters, applyFilters, resetFilters } = jobsSlice.actions
export default jobsSlice.reducer