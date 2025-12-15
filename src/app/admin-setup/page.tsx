'use client'

import { useState } from 'react'

export default function AdminSetupPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const createAdmin = async () => {
    setIsLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        error: 'Gagal terhubung ke API',
        details: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const checkAdmin = async () => {
    setIsLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/admin', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        error: 'Gagal terhubung ke API',
        details: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Setup Admin Account
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              SMK LPPMRI 2 - E-Learning Portal
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4">
              <h3 className="font-semibold text-emerald-900 dark:text-emerald-100 mb-2">
                👤 Admin Account Details:
              </h3>
              <div className="text-sm text-emerald-800 dark:text-emerald-200 space-y-1">
                <p><strong>Username:</strong> admin</p>
                <p><strong>NIS:</strong> 3114891191</p>
                <p><strong>Password:</strong> admin123</p>
                <p><strong>Email:</strong> admin@smklppmri2.sch.id</p>
                <p><strong>Role:</strong> admin</p>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                📋 Instructions:
              </h3>
              <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-decimal list-inside">
                <li>Pastikan database sudah di-setup (gunakan halaman /setup)</li>
                <li>Klik tombol "Create Admin Account" untuk membuat akun admin</li>
                <li>Gunakan kredensial di atas untuk login</li>
                <li>Simpan kredensial dengan aman</li>
              </ol>
            </div>

            <div className="flex gap-4">
              <button
                onClick={checkAdmin}
                disabled={isLoading}
                className="flex-1 h-12 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? 'Checking...' : '🔍 Check Admin'}
              </button>

              <button
                onClick={createAdmin}
                disabled={isLoading}
                className="flex-1 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? 'Creating...' : '👑 Create Admin'}
              </button>
            </div>

            {result && (
              <div className={`rounded-lg p-4 ${
                result.error 
                  ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800' 
                  : result.exists === false
                  ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800'
                  : 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  result.error 
                    ? 'text-red-900 dark:text-red-100' 
                    : result.exists === false
                    ? 'text-yellow-900 dark:text-yellow-100'
                    : 'text-green-900 dark:text-green-100'
                }`}>
                  {result.error ? '❌ Error' : result.exists === false ? 'ℹ️ Info' : '✅ Success'}
                </h3>
                
                <p className={`text-sm mb-3 ${
                  result.error 
                    ? 'text-red-800 dark:text-red-200' 
                    : result.exists === false
                    ? 'text-yellow-800 dark:text-yellow-200'
                    : 'text-green-800 dark:text-green-200'
                }`}>
                  {result.message}
                </p>

                {result.admin && (
                  <div className="mt-3 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2 text-slate-700 dark:text-slate-300">
                      Admin Account Info:
                    </h4>
                    <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                      <p><strong>ID:</strong> {result.admin.id}</p>
                      <p><strong>Name:</strong> {result.admin.name}</p>
                      <p><strong>Email:</strong> {result.admin.email}</p>
                      <p><strong>Username:</strong> {result.admin.username}</p>
                      <p><strong>NIS:</strong> {result.admin.nis}</p>
                      <p><strong>Role:</strong> {result.admin.role}</p>
                      <p><strong>Status:</strong> {result.admin.is_active ? 'Active' : 'Inactive'}</p>
                    </div>
                  </div>
                )}

                {result.login_credentials && (
                  <div className="mt-3 p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2 text-emerald-800 dark:text-emerald-200">
                      🗝️ Login Credentials:
                    </h4>
                    <div className="text-xs text-emerald-700 dark:text-emerald-300 space-y-1 font-mono">
                      <p><strong>Username:</strong> {result.login_credentials.username}</p>
                      <p><strong>NIS:</strong> {result.login_credentials.nis}</p>
                      <p><strong>Password:</strong> {result.login_credentials.password}</p>
                    </div>
                  </div>
                )}

                {result.error && (
                  <details className="mt-3">
                    <summary className="text-sm font-medium cursor-pointer text-red-700 dark:text-red-300">
                      Error Details
                    </summary>
                    <pre className="mt-2 text-xs text-red-600 dark:text-red-400 whitespace-pre-wrap">
                      {result.error}
                      {result.details && `\n\nDetails: ${result.details}`}
                    </pre>
                  </details>
                )}
              </div>
            )}

            {result && !result.error && (
              <div className="text-center space-y-3">
                <a
                  href="/"
                  className="inline-flex items-center px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-full transition-colors"
                >
                  🚀 Go to Login Page
                </a>
                <div className="text-xs text-slate-500">
                  <p>💡 Simpan kredensial admin dengan aman!</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}