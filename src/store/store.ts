import { configureStore } from '@reduxjs/toolkit'
import jobsReducer from './slices/jobsSlice'
import resumesReducer from './slices/resumesSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    jobs: jobsReducer,
    resumes: resumesReducer,
    ui: uiReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

