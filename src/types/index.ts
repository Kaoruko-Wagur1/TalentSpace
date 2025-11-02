export interface Job {
  id: string
  title: string
  category: string
  description: string
  city: string
  salary: string
  level?: string
  company?: string
  employerName?: string
  employerPhone?: string
  image?: string
  requirements?: string[]
  responsibilities?: string[]
  conditions?: string[]
  postedAt?: string
  type?: string
}

export interface Resume {
  id: string
  name: string
  surname?: string
  profession: string
  city: string
  skills: string
  phone: string
  experience?: string
  age?: number
  about?: string
  image?: string
}

export const CITIES = [
  "Бишкек",
  "Ош",
  "Алматы",
  "Москва",
  "Санкт-Петербург",
  "Лондон",
  "Берлин",
  "Дубай",
  "Париж",
  "Нью-Йорк",
  "Токио",
  "Сеул",
  "Варшава",
  "Прага",
  "Барселона",
  "Сидней",
  "Анкара",
  "Милан",
  "Пекин",
  "Киев"
]

export const PROFESSIONS = [
  "Frontend Developer",
  "Backend Developer",
  "Fullstack Developer",
  "UI/UX Designer",
  "Graphic Designer",
  "Project Manager",
  "QA Engineer",
  "DevOps Engineer",
  "Marketing Specialist",
  "SMM Manager",
  "Copywriter",
  "Data Analyst",
  "Game Developer",
  "HR Manager",
  "Sales Manager",
  "Customer Support",
  "Accountant",
  "Business Analyst",
  "Video Editor",
  "Motion Designer",
  "Mobile Developer",
  "Product Manager",
  "Lawyer",
  "Architect",
  "Doctor",
  "Teacher",
  "Photographer",
  "System Administrator",
  "Network Engineer",
  "Cybersecurity Specialist",
  "Database Administrator",
  "Cloud Architect",
  "Machine Learning Engineer",
  "AI Research Scientist",
  "Blockchain Developer",
  "Embedded Systems Engineer",
  "Robotics Engineer",
  "Computer Vision Engineer",
  "NLP Engineer",
  "Data Scientist",
  "Big Data Engineer",
  "ETL Developer",
  "Business Intelligence Analyst",
  "ERP Consultant",
  "CRM Specialist",
  "SEO Specialist",
  "Content Manager",
  "Brand Manager",
  "Public Relations Specialist",
  "Event Planner",
  "Social Media Coordinator",
  "Market Research Analyst",
  "Financial Analyst",
  "Investment Banker",
  "Tax Consultant",
  "Insurance Specialist",
  "Real Estate Agent",
  "Interior Designer",
  "Fashion Designer",
  "Industrial Designer",
  "Animation Artist",
  "3D Modeler",
  "Sound Engineer",
  "Game Designer",
  "Technical Writer",
  "Translator",
  "Interpreter"
]

export const LEVELS = ["Junior", "Middle", "Senior"]

// Функция для определения страны по городу
export const getCountryByCity = (city: string): string => {
  const countryMap: { [key: string]: string } = {
    'Бишкек': 'KG',
    'Ош': 'KG',
    'Алматы': 'KZ',
    'Москва': 'RU',
    'Санкт-Петербург': 'RU',
    'Екатеринбург': 'RU',
    'Казань': 'RU',
    'Новосибирск': 'RU',
    'Ростов-на-Дону': 'RU',
    'Лондон': 'GB',
    'Берлин': 'DE',
    'Дубай': 'AE',
    'Париж': 'FR',
    'Нью-Йорк': 'US',
    'Токио': 'JP',
    'Сеул': 'KR',
    'Варшава': 'PL',
    'Прага': 'CZ',
    'Барселона': 'ES',
    'Сидней': 'AU',
    'Анкара': 'TR',
    'Милан': 'IT',
    'Пекин': 'CN',
    'Киев': 'UA'
  }
  return countryMap[city] || 'US'
}

// Функция для форматирования номера телефона в зависимости от страны
export const formatPhoneNumberByCountry = (phone: string, country: string): string => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')
  
  switch (country) {
    case 'KG': // Kyrgyzstan
      // Format: +996 XXX XXX XXX
      if (cleaned.length >= 9) {
        return `+996 ${cleaned.slice(-9, -6)} ${cleaned.slice(-6, -3)} ${cleaned.slice(-3)}`
      }
      return phone
    case 'KZ': // Kazakhstan
      // Format: +7 XXX XXX XX XX
      if (cleaned.length >= 10) {
        return `+7 ${cleaned.slice(-10, -7)} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4, -2)} ${cleaned.slice(-2)}`
      }
      return phone
    case 'RU': // Russia
      // Format: +7 XXX XXX XX XX
      if (cleaned.length >= 10) {
        return `+7 ${cleaned.slice(-10, -7)} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4, -2)} ${cleaned.slice(-2)}`
      }
      return phone
    case 'US': // United States
      // Format: +1 (XXX) XXX-XXXX
      if (cleaned.length >= 10) {
        return `+1 (${cleaned.slice(-10, -7)}) ${cleaned.slice(-7, -4)}-${cleaned.slice(-4)}`
      }
      return phone
    case 'GB': // United Kingdom
      // Format: +44 XXXX XXX XXX
      if (cleaned.length >= 10) {
        return `+44 ${cleaned.slice(-10, -6)} ${cleaned.slice(-6, -3)} ${cleaned.slice(-3)}`
      }
      return phone
    case 'DE': // Germany
      // Format: +49 XXX XXXXXXX
      if (cleaned.length >= 11) {
        return `+49 ${cleaned.slice(-11, -7)} ${cleaned.slice(-7)}`
      }
      return phone
    case 'AE': // United Arab Emirates
      // Format: +971 X XXX XXXX
      if (cleaned.length >= 8) {
        return `+971 ${cleaned.slice(-8, -7)} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    case 'FR': // France
      // Format: +33 X XX XX XX XX
      if (cleaned.length >= 9) {
        return `+33 ${cleaned.slice(-9, -8)} ${cleaned.slice(-8, -6)} ${cleaned.slice(-6, -4)} ${cleaned.slice(-4, -2)} ${cleaned.slice(-2)}`
      }
      return phone
    case 'JP': // Japan
      // Format: +81 XX XXXX XXXX
      if (cleaned.length >= 10) {
        return `+81 ${cleaned.slice(-10, -8)} ${cleaned.slice(-8, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    case 'KR': // South Korea
      // Format: +82 XX XXXX XXXX
      if (cleaned.length >= 10) {
        return `+82 ${cleaned.slice(-10, -8)} ${cleaned.slice(-8, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    case 'PL': // Poland
      // Format: +48 XXX XXX XXX
      if (cleaned.length >= 9) {
        return `+48 ${cleaned.slice(-9, -6)} ${cleaned.slice(-6, -3)} ${cleaned.slice(-3)}`
      }
      return phone
    case 'CZ': // Czech Republic
      // Format: +420 XXX XXX XXX
      if (cleaned.length >= 9) {
        return `+420 ${cleaned.slice(-9, -6)} ${cleaned.slice(-6, -3)} ${cleaned.slice(-3)}`
      }
      return phone
    case 'ES': // Spain
      // Format: +34 XXX XXX XXX
      if (cleaned.length >= 9) {
        return `+34 ${cleaned.slice(-9, -6)} ${cleaned.slice(-6, -3)} ${cleaned.slice(-3)}`
      }
      return phone
    case 'AU': // Australia
      // Format: +61 X XXXX XXXX
      if (cleaned.length >= 9) {
        return `+61 ${cleaned.slice(-9, -8)} ${cleaned.slice(-8, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    case 'TR': // Turkey
      // Format: +90 XXX XXX XXXX
      if (cleaned.length >= 10) {
        return `+90 ${cleaned.slice(-10, -7)} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    case 'IT': // Italy
      // Format: +39 XXX XXX XXXX
      if (cleaned.length >= 10) {
        return `+39 ${cleaned.slice(-10, -7)} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    case 'CN': // China
      // Format: +86 XXX XXXX XXXX
      if (cleaned.length >= 11) {
        return `+86 ${cleaned.slice(-11, -8)} ${cleaned.slice(-8, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    case 'UA': // Ukraine
      // Format: +380 XX XXX XXXX
      if (cleaned.length >= 9) {
        return `+380 ${cleaned.slice(-9, -7)} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4)}`
      }
      return phone
    default:
      return phone
  }
}

// Функция для определения валюты по городу
export const getCurrencyByCity = (city: string): string => {
  const currencyMap: { [key: string]: string } = {
    'Бишкек': 'сом',
    'Ош': 'сом',
    'Алматы': 'тенге',
    'Москва': 'руб',
    'Санкт-Петербург': 'руб',
    'Екатеринбург': 'руб',
    'Казань': 'руб',
    'Новосибирск': 'руб',
    'Ростов-на-Дону': 'руб',
    'Лондон': '£',
    'Берлин': '€',
    'Дубай': 'AED',
    'Париж': '€',
    'Нью-Йорк': '$',
    'Токио': '¥',
    'Сеул': '₩',
    'Варшава': 'zł',
    'Прага': 'Kč',
    'Барселона': '€',
    'Сидней': 'A$',
    'Анкара': '₺',
    'Милан': '€',
    'Пекин': '¥',
    'Киев': '₴'
  }
  return currencyMap[city] || '$'
}

// Функция для получения средних зарплат по городам
export const getAverageSalary = (city: string, profession: string): { min: number, max: number } => {
  const baseSalaries: { [key: string]: { [key: string]: { min: number, max: number } } } = {
    'Бишкек': {
      'IT': { min: 75000, max: 130000 },
      'Design': { min: 65000, max: 110000 },
      'Marketing': { min: 55000, max: 95000 },
      'Sales': { min: 50000, max: 85000 },
      'Finance': { min: 65000, max: 110000 },
      'Management': { min: 95000, max: 180000 },
      'Analytics': { min: 70000, max: 120000 }
    },
    'Москва': {
      'IT': { min: 150000, max: 400000 },
      'Design': { min: 120000, max: 300000 },
      'Marketing': { min: 100000, max: 250000 },
      'Sales': { min: 90000, max: 220000 },
      'Finance': { min: 130000, max: 350000 },
      'Management': { min: 200000, max: 500000 },
      'Analytics': { min: 140000, max: 320000 }
    },
    'Лондон': {
      'IT': { min: 8000, max: 20000 },
      'Design': { min: 7000, max: 16000 },
      'Marketing': { min: 6000, max: 13000 },
      'Sales': { min: 5500, max: 12000 },
      'Finance': { min: 7500, max: 17000 },
      'Management': { min: 10000, max: 25000 },
      'Analytics': { min: 8000, max: 18000 }
    },
    'Нью-Йорк': {
      'IT': { min: 10000, max: 25000 },
      'Design': { min: 9000, max: 20000 },
      'Marketing': { min: 8000, max: 17000 },
      'Sales': { min: 7000, max: 15000 },
      'Finance': { min: 9500, max: 22000 },
      'Management': { min: 13000, max: 30000 },
      'Analytics': { min: 10000, max: 23000 }
    },
    'Алматы': {
      'IT': { min: 300000, max: 420000 },
      'Design': { min: 200000, max: 280000 },
      'Marketing': { min: 310000, max: 400000 },
      'Sales': { min: 270000, max: 360000 },
      'Finance': { min: 200000, max: 410000 },
      'Management': { min: 360000, max: 450000 },
      'Analytics': { min: 240000, max: 320000 }
    },
    'Санкт-Петербург': {
      'IT': { min: 130000, max: 350000 },
      'Design': { min: 110000, max: 280000 },
      'Marketing': { min: 95000, max: 220000 },
      'Sales': { min: 85000, max: 190000 },
      'Finance': { min: 120000, max: 300000 },
      'Management': { min: 180000, max: 450000 },
      'Analytics': { min: 130000, max: 300000 }
    }
  }
  
  return baseSalaries[city]?.[profession] || { min: 80000, max: 150000 }
}

