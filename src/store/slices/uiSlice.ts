import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UiState {
  language: 'ru' | 'en'
  theme: 'light' | 'dark'
  isModalOpen: boolean
  modalType: 'application' | 'contact' | null
  selectedJobId: string | null
  selectedResumeId: string | null
}

const initialState: UiState = {
  language: 'ru',
  theme: (localStorage.getItem('theme') as 'light' | 'dark') || 'light',
  isModalOpen: false,
  modalType: null,
  selectedJobId: null,
  selectedResumeId: null
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<'ru' | 'en'>) => {
      state.language = action.payload
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', state.theme)
      document.documentElement.classList.toggle('dark', state.theme === 'dark')
    },
    openModal: (state, action: PayloadAction<{ type: 'application' | 'contact', jobId?: string, resumeId?: string }>) => {
      state.isModalOpen = true
      state.modalType = action.payload.type
      state.selectedJobId = action.payload.jobId || null
      state.selectedResumeId = action.payload.resumeId || null
    },
    closeModal: (state) => {
      state.isModalOpen = false
      state.modalType = null
      state.selectedJobId = null
      state.selectedResumeId = null
    }
  }
})

export const { setLanguage, toggleTheme, openModal, closeModal } = uiSlice.actions
export default uiSlice.reducer

