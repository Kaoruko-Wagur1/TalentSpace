import { Link } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'
import './Auth.css'

const Login = () => {
  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-card">
            <h1>Вход</h1>
            <p className="auth-subtitle">Войдите в свой аккаунт</p>

            <form className="auth-form">
              <div className="form-group">
                <label className="form-label">Email</label>
                <div className="input-with-icon">
                  <Mail size={20} />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Пароль</label>
                <div className="input-with-icon">
                  <Lock size={20} />
                  <input
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="form-options">
                <label>
                  <input type="checkbox" />
                  Запомнить меня
                </label>
                <a href="#" className="forgot-link">
                  Забыли пароль?
                </a>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Войти
              </button>
            </form>

            <div className="auth-divider">
              <span>или</span>
            </div>

            <p className="auth-footer">
              Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login












