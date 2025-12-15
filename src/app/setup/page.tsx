'use client'

import { useState } from 'react'

export default function SetupPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const testConnection = async () => {
    setIsLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/setup', {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Setup Database Supabase
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              SMK LPPMRI 2 - E-Learning Portal
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                📋 Cara Setup Database:
              </h3>
              <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-decimal list-inside">
                <li>Buka Supabase Dashboard: <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="underline">supabase.com/dashboard</a></li>
                <li>Pilih project Anda</li>
                <li>Buka SQL Editor</li>
                <li>Copy dan paste SQL script yang muncul di bawah</li>
                <li>Klik "Run" untuk menjalankan script</li>
                <li>Kembali ke halaman ini dan test koneksi</li>
              </ol>
            </div>

            <button
              onClick={testConnection}
              disabled={isLoading}
              className="w-full h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? 'Testing...' : '🔗 Test Koneksi Supabase'}
            </button>

            {result && (
              <div className={`rounded-lg p-4 ${
                result.error 
                  ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800' 
                  : result.setup_required
                  ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800'
                  : 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  result.error 
                    ? 'text-red-900 dark:text-red-100' 
                    : result.setup_required
                    ? 'text-yellow-900 dark:text-yellow-100'
                    : 'text-green-900 dark:text-green-100'
                }`}>
                  {result.error ? '❌ Error' : result.setup_required ? '⚠️ Setup Required' : '✅ Success'}
                </h3>
                
                <p className={`text-sm mb-3 ${
                  result.error 
                    ? 'text-red-800 dark:text-red-200' 
                    : result.setup_required
                    ? 'text-yellow-800 dark:text-yellow-200'
                    : 'text-green-800 dark:text-green-200'
                }`}>
                  {result.message}
                </p>

                {result.sql_script && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-sm mb-2 text-slate-700 dark:text-slate-300">
                      SQL Script (Copy ini ke Supabase SQL Editor):
                    </h4>
                    <textarea
                      readOnly
                      value={result.sql_script}
                      className="w-full h-64 p-3 text-xs font-mono bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100"
                      onClick={(e) => e.currentTarget.select()}
                    />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(result.sql_script)
                        alert('SQL Script copied to clipboard!')
                      }}
                      className="mt-2 px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white text-sm rounded-lg transition-colors"
                    >
                      📋 Copy SQL Script
                    </button>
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

            {result && !result.setup_required && !result.error && (
              <div className="text-center">
                <a
                  href="/"
                  className="inline-flex items-center px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-full transition-colors"
                >
                  🚀 Go to Login Page
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}