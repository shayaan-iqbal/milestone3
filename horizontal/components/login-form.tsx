"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogin = () => {
    router.push("/dashboard")
  }
 
  if (!mounted) {
    return (
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left side - Welcome Card Loading */}
          <div className="bg-[#58CC02] rounded-3xl p-8 shadow-lg text-white flex flex-col justify-center">
            <div className="h-12 w-3/4 bg-white/20 rounded-xl mb-4 animate-pulse" />
            <div className="h-6 w-full bg-white/10 rounded-xl mb-6 animate-pulse" />
            <div className="flex items-center justify-center">
              <div className="w-48 h-48 bg-white/10 rounded-full animate-pulse" />
            </div>
          </div>

          {/* Right side - Login Form Loading */}
          <Card className="shadow-xl border-2 rounded-3xl">
            <CardHeader className="space-y-3 pb-6">
              <div className="h-10 w-1/2 bg-muted rounded-xl animate-pulse" />
              <div className="h-5 w-3/4 bg-muted rounded-xl animate-pulse" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-5">
                <div className="grid gap-2">
                  <div className="h-5 w-16 bg-muted rounded animate-pulse" />
                  <div className="h-12 w-full rounded-xl border-2 border-input bg-transparent animate-pulse" />
                </div>
                <div className="grid gap-2">
                  <div className="h-5 w-20 bg-muted rounded animate-pulse" />
                  <div className="h-12 w-full rounded-xl border-2 border-input bg-transparent animate-pulse" />
                </div>
                <div className="h-12 w-full rounded-xl bg-muted animate-pulse" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left side - Welcome Card */}
        <div className="bg-[#58CC02] rounded-3xl p-8 shadow-lg text-white flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-xl mb-6 text-white/90">Ready to continue your learning journey?</p>
          <div className="flex items-center justify-center">
            <img
              src="/regular-mode.png"
              alt="Mascot"
              className="w-48 h-48 object-contain"
            />
          </div>
        </div>

        {/* Right side - Login Form */}
        <Card className="shadow-xl border-2 rounded-3xl">
          <CardHeader className="space-y-3 pb-6">
            <CardTitle className="text-3xl md:text-4xl font-bold">Sign In</CardTitle>
            <CardDescription className="text-base">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent suppressHydrationWarning>
            <form suppressHydrationWarning>
              <div className="flex flex-col gap-5" suppressHydrationWarning>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-base font-semibold">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="alex@example.com"
                    required
                    className="h-12 text-base rounded-xl border-2"
                    suppressHydrationWarning
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password" className="text-base font-semibold">Password</Label>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm text-[#1CB0F6] underline-offset-4 hover:underline font-semibold"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    required
                    className="h-12 text-base rounded-xl border-2"
                    suppressHydrationWarning
                  />
                </div>
                <Button type="button" onClick={handleLogin} className="w-full h-12 text-base bg-[#58CC02] hover:bg-[#58CC02]/90 text-white rounded-xl font-bold shadow-lg">
                  Sign In
                </Button>
              </div>
              <div className="mt-5 text-center text-base">
                Don&apos;t have an account?{" "}
                <a href="#" className="text-[#1CB0F6] underline underline-offset-4 font-semibold hover:text-[#1CB0F6]/80">
                  Sign up
                </a>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
