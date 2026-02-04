'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useRegisterAccount } from '@/features/auth/hooks/use-register'
import { RegisterAccount } from '@/types/account'
import { User, Upload } from 'lucide-react'
import { cn } from "@/lib/utils"

import logo2 from '../../public/logo2.png'

export default function RegisterForm() {
  const router = useRouter()
  const registerMutation = useRegisterAccount()

  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>('')
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    email: '',
    phone: '',
    gender: '0',
  })

  // 1. TĂNG CHIỀU CAO INPUT: h-10 -> h-12 (48px) cho to rõ
  const inputStyles = "h-12 rounded-xl border-transparent bg-slate-50 px-4 text-sm shadow-sm transition-all duration-200 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-blue-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/10 hover:bg-slate-100"

  const passwordsMatch = formData.confirmPassword.length === 0 || formData.password === formData.confirmPassword

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { toast.error('Vui lòng chọn ảnh hợp lệ'); return }
    if (file.size > 5 * 1024 * 1024) { toast.error('Ảnh tối đa 5MB'); return }
    setAvatarFile(file)
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((p) => ({ ...p, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) { toast.error('Mật khẩu không khớp'); return }
    try {
      await registerMutation.mutateAsync({
        username: formData.username,
        email: formData.email,
        fullName: formData.fullName,
        password: formData.password,
        phone: formData.phone,
        gender: parseInt(formData.gender),
        avatarFile: avatarFile ?? undefined,
        image: '', status: 1, bannedReason: null, createdDate: '', lastEdited: null, roleName: ''
      } as RegisterAccount)
      toast.success('Đăng ký thành công! Vui lòng đăng nhập')
      router.push('/login')
    } catch (err: unknown) {
      toast.error((err as { message?: string })?.message || 'Đăng ký thất bại')
    }
  }

  return (
    // 2. TĂNG ĐỘ RỘNG CONTAINER: max-w-5xl -> max-w-6xl
    <div className="flex flex-col gap-4 w-full max-w-6xl mx-auto p-4 -mt-8 md:-mt-10 lg:-mt-12 transition-all duration-500 ease-out z-10">

      <Card className="border-none rounded-[32px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] bg-white ring-1 ring-slate-100 overflow-visible">
        <CardContent className="grid p-0 md:grid-cols-2">

          {/* CỘT FORM: Tăng padding để thoáng hơn (p-10) */}
          <div className="flex flex-col justify-center p-8 md:p-12 bg-white md:rounded-l-[32px] rounded-t-[32px] md:rounded-tr-none z-10 relative">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6"> {/* Tăng gap tổng */}

                {/* Header */}
                <div className="text-center md:text-left space-y-2">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                    <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden cursor-pointer hover:scale-105 transition-transform" onClick={() => router.push('/')}>
                      <Image src={logo2} alt="Logo" width={28} height={28} className="object-contain" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-slate-900">Alpha Code</span>
                  </div>
                  <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Tạo tài khoản mới</h1>
                  <p className="text-sm text-slate-500">Tham gia cộng đồng học tập và sáng tạo robot.</p>
                </div>

                {/* Form Fields: Tăng gap-3 -> gap-5 */}
                <div className="grid gap-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="fullName" className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">Họ và tên</Label>
                      <Input id="fullName" name="fullName" placeholder="Nguyễn Văn A" className={inputStyles} value={formData.fullName} onChange={handleChange} required />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="username" className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">Tên đăng nhập</Label>
                      <Input id="username" name="username" placeholder="user123" className={inputStyles} value={formData.username} onChange={handleChange} required />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="email@example.com" className={inputStyles} value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone" className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">SĐT</Label>
                      <Input id="phone" name="phone" placeholder="09xxxxxxx" className={inputStyles} value={formData.phone} onChange={handleChange} />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 items-end">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">Ảnh đại diện</Label>
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                          {previewUrl ? <Image src={previewUrl} alt="Preview" fill className="object-cover" /> : <User className="w-6 h-6 text-slate-400" />}
                        </div>
                        <label htmlFor="avatar-upload" className="cursor-pointer flex-1">
                          <div className="flex items-center justify-center w-full h-12 px-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 hover:bg-white hover:border-blue-500 hover:text-blue-600 transition-all text-sm text-slate-500 font-medium group">
                            <Upload className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                            <span>Tải ảnh</span>
                          </div>
                          <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleFile} />
                        </label>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">Giới tính</Label>
                      <Select value={formData.gender} onValueChange={(v) => setFormData((p) => ({ ...p, gender: v }))}>
                        <SelectTrigger className={inputStyles}><SelectValue placeholder="Chọn" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Nam</SelectItem><SelectItem value="2">Nữ</SelectItem><SelectItem value="0">Khác</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="password" className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">Mật khẩu</Label>
                      <Input id="password" name="password" type="password" placeholder="••••••••" className={inputStyles} value={formData.password} onChange={handleChange} required />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="confirmPassword" className="text-xs font-bold text-slate-600 uppercase tracking-wide ml-1">Xác nhận</Label>
                      <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" className={cn(inputStyles, !passwordsMatch && formData.confirmPassword && 'bg-red-50 ring-1 ring-red-200')} value={formData.confirmPassword} onChange={handleChange} required />
                    </div>
                  </div>
                  {!passwordsMatch && formData.confirmPassword.length > 0 && <p className="text-xs font-medium text-red-600 -mt-2 ml-1 animate-pulse">* Mật khẩu không khớp</p>}
                </div>

                <div className="space-y-4 pt-4">
                  <Button type="submit" className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-base shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all" disabled={registerMutation.isPending || !passwordsMatch}>
                    {registerMutation.isPending ? 'Đang khởi tạo...' : 'Đăng ký tài khoản'}
                  </Button>
                  <div className="text-center text-sm text-slate-600">Đã có tài khoản? <a href="/login" className="font-bold text-blue-600 hover:underline">Đăng nhập</a></div>
                </div>
              </div>
            </form>
          </div>

          {/* CỘT PHẢI: Tăng kích thước để cân đối */}
          <div className="hidden md:block relative h-full min-h-[680px] group perspective-1000">
            <div className="absolute inset-0 bg-slate-50 rounded-r-[32px] transition-all duration-500 ease-out transform origin-center 
                             hover:scale-[1.05] hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] hover:z-50 border-l border-slate-100 overflow-hidden group-hover:rounded-[32px]">

              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 transition-transform duration-700 group-hover:translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-400/20 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 transition-transform duration-700 group-hover:-translate-x-1/2" />

              <div className="absolute inset-5 rounded-2xl overflow-hidden border border-slate-100 bg-white shadow-inner group-hover:shadow-lg transition-all duration-500">
                <Image
                  src="/img_signup.webp"
                  alt="Alpha Mini"
                  fill
                  className="object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                  priority
                />
              </div>

              <div className="absolute bottom-10 left-10 right-10 transition-transform duration-500 group-hover:translate-y-[-8px]">
                <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-white/50 group-hover:shadow-md">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
                    </div>
                    <p className="text-sm font-medium text-slate-700 italic leading-relaxed">
                      "Giáo dục là vũ khí mạnh nhất để thay đổi thế giới."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </CardContent>
      </Card>

      <div className="text-center text-xs text-slate-400 gap-3 flex justify-center">
        <a href="#" className="hover:text-slate-600 transition-colors">Điều khoản</a><span>•</span><a href="#" className="hover:text-slate-600 transition-colors">Bảo mật</a>
      </div>
    </div>
  )
}