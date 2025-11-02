import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Resume, CITIES } from '../../types'

// Define the structure of the resumes state
interface ResumesState {
  resumes: Resume[]
  filteredResumes: Resume[]
  filters: {
    search: string
    city: string
    profession: string
    experience: string
  }
}

// Generate mock resume data
const generateResumes = (): Resume[] => {
  const resumes: Resume[] = []
  // Sample names for resumes
  const names = [
    'Алексей', 'Мария', 'Дмитрий', 'Анна', 'Иван', 'Елена', 'Сергей', 'Ольга', 'Андрей', 'Наталья',
    'Владимир', 'Татьяна', 'Павел', 'Юлия', 'Денис', 'Ирина', 'Александр', 'Светлана', 'Михаил', 'Екатерина',
    'Николай', 'Людмила', 'Анатолий', 'Валентина', 'Виктор', 'Галина', 'Геннадий', 'Зоя', 'Игорь', 'Инна',
    'Кирилл', 'Лариса', 'Леонид', 'Маргарита', 'Максим', 'Надежда', 'Олег', 'Раиса', 'Роман', 'Светлана',
    'Станислав', 'Тамара', 'Федор', 'Эльвира', 'Юрий', 'Яна', 'Артем', 'Вера', 'Глеб', 'Дарья'
  ]
  
  // Sample surnames for resumes
  const surnames = [
    'Иванов', 'Петров', 'Сидоров', 'Козлов', 'Смирнов', 'Морозов', 'Волков', 'Новиков', 'Соколов', 'Попов',
    'Лебедев', 'Федоров', 'Козлов', 'Морозов', 'Волков', 'Новиков', 'Соколов', 'Попов', 'Лебедев', 'Федоров',
    'Козлов', 'Морозов', 'Волков', 'Новиков', 'Соколов', 'Попов', 'Лебедев', 'Федоров', 'Козлов', 'Морозов',
    'Волков', 'Новиков', 'Соколов', 'Попов', 'Лебедев', 'Федоров', 'Козлов', 'Морозов', 'Волков', 'Новиков',
    'Соколов', 'Попов', 'Лебедев', 'Федоров', 'Козлов', 'Морозов', 'Волков', 'Новиков', 'Соколов', 'Попов'
  ]
  
  // Sample professions
  const professions = [
    'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'UI/UX Designer', 'Graphic Designer',
    'Project Manager', 'QA Engineer', 'DevOps Engineer', 'Marketing Specialist', 'SMM Manager',
    'Copywriter', 'Data Analyst', 'Game Developer', 'HR Manager', 'Sales Manager',
    'Customer Support', 'Accountant', 'Business Analyst', 'Video Editor', 'Motion Designer',
    'Mobile Developer', 'Product Manager', 'System Administrator', 'Content Manager', 'HR Specialist',
    'Lawyer', 'Architect', 'Doctor', 'Teacher', 'Photographer', 'Chef', 'Translator', 'Journalist',
    'Psychologist', 'Economist', 'Engineer', 'Scientist', 'Artist', 'Musician', 'Writer', 'Consultant'
  ]
  
  // Sample skill sets
  const skillsSets = [
    'React, TypeScript, JavaScript, HTML, CSS',
    'Figma, Adobe Creative Suite, User Research, Prototyping',
    'Node.js, Python, PostgreSQL, MongoDB, Docker',
    'Digital Marketing, SMM, Google Analytics, Content Creation',
    'Python, SQL, Tableau, Power BI, Statistics',
    'Java, Spring Boot, MySQL, Redis, Kubernetes',
    'Vue.js, Nuxt.js, Tailwind CSS, GraphQL',
    'Angular, RxJS, NgRx, Material Design',
    'PHP, Laravel, MySQL, Redis, AWS',
    'C#, .NET Core, SQL Server, Azure',
    'Go, Gin, PostgreSQL, Docker, Kubernetes',
    'Ruby, Rails, PostgreSQL, Redis, Heroku',
    'Swift, iOS Development, Core Data, Alamofire',
    'Kotlin, Android Development, Room, Retrofit',
    'Flutter, Dart, Firebase, Provider',
    'React Native, Redux, AsyncStorage, Axios',
    'Unity, C#, Game Development, 3D Modeling',
    'Unreal Engine, C++, Blueprint, Animation',
    'Photoshop, Illustrator, InDesign, After Effects',
    'Sketch, Figma, Principle, Framer',
    'WordPress, PHP, MySQL, WooCommerce',
    'Shopify, Liquid, JavaScript, CSS',
    'Magento, PHP, MySQL, JavaScript',
    'Drupal, PHP, MySQL, Twig',
    'Joomla, PHP, MySQL, JavaScript'
  ]
  
  // Experience levels
  const experienceLevels = ['1 год', '2 года', '3 года', '4 года', '5 лет', '6 лет', '7 лет', '8 лет', '9 лет', '10+ лет']
  
  // Generate 1000 random resumes
  for (let i = 1; i <= 1000; i++) {
    // Randomly select name, surname, profession, city, skills, and experience
    const name = names[Math.floor(Math.random() * names.length)]
    const surname = surnames[Math.floor(Math.random() * surnames.length)]
    const profession = professions[Math.floor(Math.random() * professions.length)]
    const city = CITIES[Math.floor(Math.random() * CITIES.length)]
    const skills = skillsSets[Math.floor(Math.random() * skillsSets.length)]
    const experience = experienceLevels[Math.floor(Math.random() * experienceLevels.length)]
    const age = Math.floor(Math.random() * 35) + 22
    
    // Generate phone number based on city
    let phone = ''
    if (city === 'Бишкек' || city === 'Ош') {
      phone = `+996 ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 90) + 10}`
    } else if (city === 'Москва' || city === 'Санкт-Петербург') {
      phone = `+7 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 90) + 10}`
    } else if (city === 'Алматы') {
      phone = `+7 ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 90) + 10} ${Math.floor(Math.random() * 90) + 10}`
    } else {
      phone = `+${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 90) + 10} ${Math.floor(Math.random() * 90) + 10}`
    }
    
    // Create resume object
    resumes.push({
      id: i.toString(),
      name: `${name} ${surname}`,
      profession,
      city,
      skills,
      phone,
      experience,
      age
    })
  }
  
  return resumes
}

// Load user-created resumes from localStorage
const loadResumesFromStorage = (): Resume[] => {
  try {
    const savedResumes = localStorage.getItem('userResumes')
    if (savedResumes) {
      return JSON.parse(savedResumes)
    }
  } catch (error) {
    console.warn('Failed to load resumes from localStorage:', error)
  }
  return []
}

// Load generated resumes from localStorage or generate new ones
const loadOrCreateResumes = (): Resume[] => {
  try {
    // Check if we have persisted generated resumes
    const persistedResumes = localStorage.getItem('generatedResumes')
    if (persistedResumes) {
      // Parse and return persisted resumes
      const parsedResumes = JSON.parse(persistedResumes)
      // Only return if it's a valid array
      if (Array.isArray(parsedResumes)) {
        return parsedResumes
      }
    }
    
    // Generate new resumes if none persisted
    const newResumes = generateResumes()
    
    // Save generated resumes to localStorage for consistency
    localStorage.setItem('generatedResumes', JSON.stringify(newResumes))
    
    return newResumes
  } catch (error) {
    console.warn('Failed to load or generate resumes:', error)
    // Fallback to generating new resumes
    return generateResumes()
  }
}

// Clear persisted resumes from localStorage
export const clearPersistedResumes = () => {
  localStorage.removeItem('generatedResumes')
}

// Initial state with generated resumes and user resumes from localStorage
const initialState: ResumesState = {
  resumes: [...loadOrCreateResumes(), ...loadResumesFromStorage()],
  filteredResumes: [],
  filters: {
    search: '',
    city: '',
    profession: '',
    experience: ''
  }
}

// Create resumes slice with reducers
const resumesSlice = createSlice({
  name: 'resumes',
  initialState,
  reducers: {
    // Add a new resume
    addResume: (state, action: PayloadAction<Resume>) => {
      const newResume = { ...action.payload, id: `user_${Date.now()}` }
      state.resumes.push(newResume)
      state.filteredResumes = state.resumes
      
      // Save user resumes to localStorage
      const userResumes = state.resumes.filter(resume => resume.id.startsWith('user_'))
      localStorage.setItem('userResumes', JSON.stringify(userResumes))
    },
    // Update an existing resume
    updateResume: (state, action: PayloadAction<Resume>) => {
      const index = state.resumes.findIndex(resume => resume.id === action.payload.id)
      if (index !== -1) {
        state.resumes[index] = action.payload
        state.filteredResumes = state.resumes
        
        // Save user resumes to localStorage
        const userResumes = state.resumes.filter(resume => resume.id.startsWith('user_'))
        localStorage.setItem('userResumes', JSON.stringify(userResumes))
      }
    },
    // Delete a resume
    deleteResume: (state, action: PayloadAction<string>) => {
      state.resumes = state.resumes.filter(resume => resume.id !== action.payload)
      state.filteredResumes = state.resumes
      
      // Save user resumes to localStorage
      const userResumes = state.resumes.filter(resume => resume.id.startsWith('user_'))
      localStorage.setItem('userResumes', JSON.stringify(userResumes))
    },
    // Set filter values
    setFilters: (state, action: PayloadAction<Partial<ResumesState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    // Apply filters to resumes
    applyFilters: (state) => {
      let filtered = [...state.resumes]
      
      // Filter by search term (name, profession, or skills)
      if (state.filters.search) {
        filtered = filtered.filter(resume => 
          resume.name.toLowerCase().includes(state.filters.search.toLowerCase()) ||
          resume.profession.toLowerCase().includes(state.filters.search.toLowerCase()) ||
          resume.skills.toLowerCase().includes(state.filters.search.toLowerCase())
        )
      }
      
      // Filter by city
      if (state.filters.city) {
        filtered = filtered.filter(resume => resume.city === state.filters.city)
      }
      
      // Filter by profession
      if (state.filters.profession) {
        filtered = filtered.filter(resume => resume.profession === state.filters.profession)
      }
      
      // Filter by experience
      if (state.filters.experience) {
        filtered = filtered.filter(resume => resume.experience === state.filters.experience)
      }
      
      state.filteredResumes = filtered
    },
    // Reset all filters
    resetFilters: (state) => {
      state.filters = {
        search: '',
        city: '',
        profession: '',
        experience: ''
      }
      state.filteredResumes = state.resumes
    }
  }
})

// Export actions and reducer
export const { addResume, updateResume, deleteResume, setFilters, applyFilters, resetFilters } = resumesSlice.actions
export default resumesSlice.reducer