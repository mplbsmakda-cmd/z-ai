'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Lock, 
  Mail, 
  Visibility, 
  VisibilityOff,
  ArrowForward 
} from 'lucide-react'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // Form states
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: ''
  })

  const [registerForm, setRegisterForm] = useState({
    fullname: '',
    nis: '',
    email: '',
    password: ''
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginForm),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: data.message })
        // Simpan user data ke localStorage (dalam aplikasi nyata gunakan session management)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        // Redirect ke dashboard setelah 2 detik
        setTimeout(() => {
          window.location.href = '/dashboard'
        }, 2000)
      } else {
        setMessage({ type: 'error', text: data.error })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Terjadi kesalahan koneksi' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    if (!agreeTerms) {
      setMessage({ type: 'error', text: 'Anda harus menyetujui syarat dan ketentuan' })
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registerForm),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: data.message })
        
        // Switch to login tab setelah registrasi berhasil
        setTimeout(() => {
          document.querySelector('[value="login"]')?.click()
          // Reset form
          setRegisterForm({ fullname: '', nis: '', email: '', password: '' })
          setAgreeTerms(false)
        }, 2000)
      } else {
        setMessage({ type: 'error', text: data.error })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Terjadi kesalahan koneksi' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-emerald-900 to-emerald-950 text-white">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-emerald-800/50 to-emerald-600/10" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 h-full">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-400/30">
              <svg className="w-8 h-8 text-emerald-400" fill="currentColor" viewBox="0 0 48 48">
                <path d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold">SMK LPPMRI 2</h2>
          </div>

          {/* Hero Content */}
          <div className="max-w-lg">
            <h1 className="text-5xl font-black leading-tight mb-6">
              Pendidikan Masa Depan Dimulai Di Sini.
            </h1>
            <p className="text-lg text-emerald-100 leading-relaxed">
              Masuk untuk mengakses kelas digital, memantau tugas, dan terhubung dengan guru Anda.
            </p>
          </div>

          {/* Footer */}
          <div className="text-sm text-emerald-200/60">
            © 2024 SMK LPPMRI 2 Kedungreja. Hak Cipta Dilindungi.
          </div>
        </div>
      </div>

      {/* Right Side - Form Section */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-8 xl:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 48 48">
                <path d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"/>
              </svg>
            </div>
            <span className="font-bold text-xl dark:text-white">SMK LPPMRI 2</span>
          </div>

          {/* Welcome Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Selamat Datang
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Portal E-Learning SMK LPPMRI 2 Kedungreja
            </p>
          </div>

          {/* Message Display */}
          {message && (
            <div className={`mb-6 p-4 rounded-lg text-sm ${
              message.type === 'success' 
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {message.text}
            </div>
          )}

          {/* Auth Tabs */}
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <TabsTrigger 
                value="login" 
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:dark:bg-slate-700"
              >
                Masuk
              </TabsTrigger>
              <TabsTrigger 
                value="register" 
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:dark:bg-slate-700"
              >
                Daftar
              </TabsTrigger>
            </TabsList>

            {/* Login Form */}
            <TabsContent value="login" className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-slate-700 dark:text-slate-300">
                    NIS / Username
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Masukkan NIS atau Username"
                      className="pl-10 h-12 rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-700 dark:text-slate-300">
                    Kata Sandi
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Masukkan kata sandi"
                      className="pl-10 pr-10 h-12 rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-emerald-500 transition-colors"
                    >
                      {showPassword ? <VisibilityOff className="w-5 h-5" /> : <Visibility className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="remember" 
                      checked={rememberMe}
                      onCheckedChange={setRememberMe}
                      className="border-slate-300 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                    />
                    <Label 
                      htmlFor="remember" 
                      className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer"
                    >
                      Ingat saya
                    </Label>
                  </div>
                  <Button variant="link" className="text-emerald-600 hover:text-emerald-700 p-0 h-auto text-sm">
                    Lupa Kata Sandi?
                  </Button>
                </div>

                <Button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300"
                >
                  {isLoading ? 'Memproses...' : 'Masuk ke Akun'}
                  <ArrowForward className="ml-2 w-5 h-5" />
                </Button>
              </form>

              <div className="text-center text-sm text-slate-600 dark:text-slate-400">
                Belum punya akun?{" "}
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-emerald-600 hover:text-emerald-700 font-semibold"
                  onClick={() => document.querySelector('[value="register"]')?.click()}
                >
                  Daftar Sekarang
                </Button>
              </div>
            </TabsContent>

            {/* Register Form */}
            <TabsContent value="register" className="space-y-4">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullname" className="text-slate-700 dark:text-slate-300 text-sm">
                      Nama Lengkap
                    </Label>
                    <Input
                      id="fullname"
                      type="text"
                      placeholder="Nama Anda"
                      className="h-11 rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      value={registerForm.fullname}
                      onChange={(e) => setRegisterForm({...registerForm, fullname: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nis" className="text-slate-700 dark:text-slate-300 text-sm">
                      NIS
                    </Label>
                    <Input
                      id="nis"
                      type="text"
                      placeholder="Nomor Induk"
                      className="h-11 rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      value={registerForm.nis}
                      onChange={(e) => setRegisterForm({...registerForm, nis: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 dark:text-slate-300 text-sm">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@sekolah.sch.id"
                      className="pl-10 h-11 rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-password" className="text-slate-700 dark:text-slate-300 text-sm">
                    Kata Sandi
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      id="reg-password"
                      type="password"
                      placeholder="Buat kata sandi"
                      className="pl-10 h-11 rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox 
                    id="terms" 
                    checked={agreeTerms}
                    onCheckedChange={setAgreeTerms}
                    className="mt-0.5 border-slate-300 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                  />
                  <Label 
                    htmlFor="terms" 
                    className="text-xs text-slate-600 dark:text-slate-400 leading-tight cursor-pointer"
                  >
                    Saya menyetujui{" "}
                    <Button variant="link" className="p-0 h-auto text-emerald-600 hover:text-emerald-700 text-xs">
                      Syarat & Ketentuan
                    </Button>{" "}
                    sekolah.
                  </Label>
                </div>

                <Button 
                  type="submit"
                  disabled={isLoading}
                  variant="outline" 
                  className="w-full h-11 rounded-full border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white font-semibold transition-all duration-300"
                >
                  {isLoading ? 'Memproses...' : 'Buat Akun Siswa'}
                </Button>
              </form>

              <div className="text-center text-sm text-slate-600 dark:text-slate-400">
                Sudah punya akun?{" "}
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-emerald-600 hover:text-emerald-700 font-semibold"
                  onClick={() => document.querySelector('[value="login"]')?.click()}
                >
                  Masuk di sini
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}