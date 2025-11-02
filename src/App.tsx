import { Routes, Route } from 'react-router-dom'
import { Provider, useSelector } from 'react-redux'
import { store, RootState } from './store/store'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Modal from './components/Modal'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import PostJob from './pages/PostJob'
import CreateResume from './pages/CreateResume'
import FindEmployees from './pages/FindEmployees'
import CandidateDetail from './pages/CandidateDetail'
import MyJobs from './pages/MyJobs'
import EditJob from './pages/EditJob'
import MyResumes from './pages/MyResumes'
import EditResume from './pages/EditResume'
import About from './pages/About'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import CareerTips from './pages/CareerTips'
import WhyUs from './pages/WhyUs'
import ReviewsPage from './pages/ReviewsPage'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import useScrollToTop from './hooks/useScrollToTop'

// Inner component with theme logic
function AppContent() {
  useScrollToTop()
  const theme = useSelector((state: RootState) => state.ui.theme)
  
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/create-resume" element={<CreateResume />} />
          <Route path="/create-resume/:id" element={<CreateResume />} />
          <Route path="/find-employees" element={<FindEmployees />} />
          <Route path="/candidates/:id" element={<CandidateDetail />} />
          <Route path="/my-jobs" element={<MyJobs />} />
          <Route path="/edit-job/:id" element={<EditJob />} />
          <Route path="/my-resumes" element={<MyResumes />} />
          <Route path="/edit-resume/:id" element={<EditResume />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/career-tips" element={<CareerTips />} />
          <Route path="/why-us" element={<WhyUs />} />
          <Route path="/reviews" element={<ReviewsPage />} />
        </Routes>
      </main>
      <Footer />
      <Modal />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  )
}

// Main App component
function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

export default App