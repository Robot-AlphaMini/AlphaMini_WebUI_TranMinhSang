'use client'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useGoogleLogin, useLogin } from "@/features/auth/hooks/use-login"
import { LoginRequest } from "@/types/login"
import { auth, GoogleAuthProvider, signInWithPopup } from "@/config/firebase-config"

import logo2 from '../../public/logo2.png'
import alphamini2 from '../../public/alpha-mini-2.webp'
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter()
  const [formData, setFormData] = useState<LoginRequest>({
    username: "",
    password: "",
  });

  const loginMutation = useLogin();
  const loginGoogleMutation = useGoogleLogin();

  useEffect(() => {
    if (loginMutation.error && (formData.username || formData.password)) {
      loginMutation.reset();
    }
  }, [formData.username, formData.password, loginMutation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(formData);
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken();
      loginGoogleMutation.mutate(token);
    } catch (error: any) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Đăng nhập Google thất bại.');
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const getErrorMessage = () => {
    if (!loginMutation.error) return null;
    const error = loginMutation.error as any;
    if (error.response?.status === 404) return 'Không tìm thấy endpoint.';
    if (error.response?.status === 401) return 'Sai thông tin đăng nhập.';
    if (error.response?.status >= 500) return 'Lỗi máy chủ. Vui lòng thử lại sau.';
    return error.message || 'Đăng nhập thất bại.';
  };

  // --- STYLE MỚI CHO INPUT ---
  // Style này sẽ đè lên style mặc định của Input:
  // 1. bg-slate-50: Nền xám nhẹ (Filled style)
  // 2. border-transparent: Ẩn viền đen đi
  // 3. Focus: Sáng nền trắng + Ring xanh loang rộng (Soft glow)
  const inputStyles = cn(
    "h-11",
    "bg-slate-50 border-transparent",
    "focus-visible:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-500/10",
    "hover:bg-slate-100",
    "shadow-sm transition-all duration-200"
  );

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden border-none shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-3xl ring-1 ring-slate-100 bg-white">
        <CardContent className="grid p-0 md:grid-cols-2 min-h-[550px]">

          {/* Cột Form */}
          <form className="flex flex-col justify-center p-8 md:p-12" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6 w-full max-w-[360px] mx-auto">

              {/* Header */}
              <div className="flex flex-col items-center text-center space-y-2 mb-2">
                <div
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100/50 flex items-center justify-center mb-2 overflow-hidden hover:scale-110 cursor-pointer transition-transform shadow-sm"
                  onClick={() => router.push('/')}
                >
                  <Image
                    src={logo2}
                    alt="Alpha Logo"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">Chào mừng trở lại!</h1>
                  <p className="text-slate-500 text-sm mt-1">
                    Khám phá thế giới robot tại <span className="font-semibold text-slate-900">Alpha Code</span>
                  </p>
                </div>
              </div>

              {/* Input Fields */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="username" className="text-xs font-semibold text-slate-600 ml-1">
                    Tên đăng nhập
                  </Label>
                  <Input
                    id="username"
                    name="username"
                    className={inputStyles} // Áp dụng style mới
                    placeholder="Nhập tên tài khoản"
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                    autoFocus
                    disabled={loginMutation.isPending}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between ml-1">
                    <Label htmlFor="password" className="text-xs font-semibold text-slate-600">
                      Mật khẩu
                    </Label>
                    <a href="/reset-password/request" className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline transition-colors">
                      Quên mật khẩu?
                    </a>
                  </div>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    className={inputStyles} // Áp dụng style mới
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    disabled={loginMutation.isPending}
                  />
                </div>

                {/* Error Message */}
                {loginMutation.error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-100 flex items-center gap-2 animate-in fade-in zoom-in-95">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 block"></span>
                    <p className="text-sm font-medium text-red-600">{getErrorMessage()}</p>
                  </div>
                )}

                {/* Buttons */}
                <div className="space-y-4 pt-2">
                  <Button
                    type="submit"
                    className="w-full h-11 rounded-xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 active:scale-[0.98] transition-all"
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending ? 'Đang xử lý...' : 'Đăng nhập'}
                  </Button>

                  <div className="relative flex items-center py-1">
                    <div className="flex-grow border-t border-slate-100"></div>
                    <span className="bg-white text-slate-400 px-3 text-[10px] font-bold uppercase tracking-wider">
                      Hoặc tiếp tục với
                    </span>
                    <div className="flex-grow border-t border-slate-100"></div>
                  </div>

                  <Button
                    variant="outline"
                    type="button"
                    className="w-full h-11 rounded-xl border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 font-medium text-sm transition-all"
                    onClick={handleGoogleLogin}
                    disabled={loginMutation.isPending}
                  >
                    <svg className="mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                      <path fill="#4285F4" d="M488 261.8c0-17.4-1.4-34-4.3-50.2H249v95h135.7c-5.9 31-23.9 57.2-50.8 74.8v62.1h82c48-44.2 75.1-109.4 75.1-181.7z" />
                      <path fill="#34A853" d="M249 492c68.1 0 125.1-22.5 166.8-61.2l-82-62.1c-22.7 15.2-51.8 24.1-84.8 24.1-65.2 0-120.5-44.1-140.2-103.5h-85.2v64.8C64.7 428.2 150.6 492 249 492z" />
                      <path fill="#FBBC05" d="M108.8 289.3c-4.9-14.9-7.6-30.8-7.6-47.3s2.7-32.4 7.6-47.3v-64.8h-85.2C10.4 162.6 0 200.6 0 242s10.4 79.4 23.6 112.1l85.2-64.8z" />
                      <path fill="#EA4335" d="M249 97.5c37.1 0 70.5 12.8 96.9 37.9l72.8-72.8C374.1 24.5 317.1 0 249 0 150.6 0 64.7 63.8 23.6 162.6l85.2 64.8c19.7-59.4 75-103.5 140.2-103.5z" />
                    </svg>
                    Google
                  </Button>
                </div>

                <div className="text-center text-sm text-slate-600 mt-6">
                  Chưa có tài khoản? {" "}
                  <a href="/signup" className="font-bold text-slate-900 hover:underline">
                    Đăng ký ngay
                  </a>
                </div>
              </div>
            </div>
          </form>

          {/* Cột Image */}
          <div className="relative hidden md:block bg-slate-50">
            {/* Lớp phủ gradient nhẹ */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 z-10" />
            <Image
              src={alphamini2}
              alt="Alpha Robot Education"
              fill
              className="object-cover"
              priority
            />
            {/* Quote card */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 z-20">
              <p className="text-xs font-medium text-slate-800 text-center leading-relaxed">
                "Kiến tạo tương lai thông qua lập trình và robotics."
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-slate-400 text-center text-[10px] space-x-3">
        <a href="#" className="hover:text-slate-600 transition-colors">Điều khoản dịch vụ</a>
        <span>&bull;</span>
        <a href="#" className="hover:text-slate-600 transition-colors">Chính sách bảo mật</a>
      </div>
    </div>
  )
}