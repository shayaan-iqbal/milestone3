import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-muted/30">
      <div className="w-full max-w-5xl">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img
              src="/regular-mode.png"
              alt="Study ACE Mascot"
              className="w-16 h-16 md:w-20 md:h-20 object-contain"
            />
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">Study ACE</h1>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
