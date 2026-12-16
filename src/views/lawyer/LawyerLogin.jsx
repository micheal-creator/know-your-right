import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import { signInWithLawyerNumber } from '../../services/lawyerAuth.js'

export default function LawyerLogin() {
  const [emailOrPhone, setEmailOrPhone] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = await signInWithLawyerNumber(emailOrPhone, password)
    if (result.ok) {
      const from = location.state?.from?.pathname || '/lawyer'
      navigate(from, { replace: true })
    } else {
      setError(result.error || 'Login failed')
    }
    setLoading(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cloud">
      <div className="card w-full max-w-md p-6 sm:p-8">
        <div className="text-center">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-white mx-auto">
            <Icon name="Scale" size={24} />
          </span>
          <h1 className="mt-4 font-heading text-[24px] font-bold text-ink">Lawyer login</h1>
          <p className="mt-2 text-muted">Sign in to manage your clients, files, and cases.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-ink">Email or Phone</label>
            <input
              type="text"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder="you@example.com or 08012345678"
              required
              className="w-full rounded-xl2 border border-line bg-card px-4 py-3 text-base focus:border-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-ink">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-xl2 border border-line bg-card px-4 py-3 text-base focus:border-accent"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-muted">
          Demo mode: any email/phone and password work.
        </p>
      </div>
    </div>
  )
}