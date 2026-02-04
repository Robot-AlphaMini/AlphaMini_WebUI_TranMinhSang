import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // --- STYLE CƠ BẢN ---
        "flex h-10 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-all file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground",

        // --- XỬ LÝ FOCUS (Làm mềm hơn) ---
        // Thay vì ring-[3px] dày cộp, ta dùng ring-1 hoặc ring-2 nhẹ nhàng
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",

        // --- XỬ LÝ LỖI (ARIA) ---
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",

        // --- CLASS TÙY CHỈNH (QUAN TRỌNG NHẤT) ---
        // Đặt ở cuối để các props từ LoginForm có thể ghi đè style mặc định
        className
      )}
      {...props}
    />
  )
}

export { Input }