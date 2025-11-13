import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Settings</h1>
          <img
            src="/regular-mode.png"
            alt="Mascot"
            className="w-20 h-20 object-contain hidden lg:block"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Account Card */}
          <div className="bg-[#58CC02] rounded-3xl p-6 shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">Account</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="username" className="text-sm font-semibold mb-1.5 block text-white">
                  Username
                </Label>
                <Input
                  id="username"
                  defaultValue="alex_student"
                  className="h-10 text-sm rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder:text-white/60"
                  disabled
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-semibold mb-1.5 block text-white">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="alex@studyace.com"
                  className="h-10 text-sm rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder:text-white/60"
                  disabled
                />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block text-white">Password</Label>
                <Button
                  variant="outline"
                  className="h-10 rounded-xl border-2 border-white/40 bg-white/10 text-white hover:bg-white/20 font-semibold text-sm w-full"
                  disabled
                >
                  Change Password
                </Button>
              </div>
            </div>
          </div>

          {/* Learning Card */}
          <div className="bg-[#1CB0F6] rounded-3xl p-6 shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">Learning</h2>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-semibold mb-2 block text-white">Difficulty Level</Label>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 rounded-xl border-2 border-white/40 bg-white/10 text-white hover:bg-white/20 font-semibold h-9 text-sm" disabled>
                    Easy
                  </Button>
                  <Button className="flex-1 bg-white text-[#1CB0F6] rounded-xl font-bold h-9 text-sm hover:bg-white/90" disabled>
                    Medium
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-xl border-2 border-white/40 bg-white/10 text-white hover:bg-white/20 font-semibold h-9 text-sm" disabled>
                    Hard
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <p className="text-sm font-semibold">Daily Reminders</p>
                <div className="relative inline-block w-12 h-7 rounded-full bg-white/20 cursor-not-allowed border-2 border-white/40">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 rounded-full bg-white"></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <p className="text-sm font-semibold">Sound Effects</p>
                <div className="relative inline-block w-12 h-7 rounded-full bg-white/20 cursor-not-allowed border-2 border-white/40">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 rounded-full bg-white"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Appearance Card */}
          <div className="bg-[#CE82FF] rounded-3xl p-6 shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">Appearance</h2>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-semibold mb-2 block text-white">Theme</Label>
                <div className="flex gap-2">
                  <Button className="flex-1 bg-white text-[#CE82FF] rounded-xl font-bold h-9 text-sm hover:bg-white/90" disabled>
                    Light
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-xl border-2 border-white/40 bg-white/10 text-white hover:bg-white/20 font-semibold h-9 text-sm" disabled>
                    Dark
                  </Button>
                </div>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 border-2 border-white/20">
                <p className="text-xs text-white/80 text-center">
                  Theme preferences are saved automatically
                </p>
              </div>
            </div>
          </div>

          {/* Notifications Card */}
          <div className="bg-[#FF4B4B] rounded-3xl p-6 shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">Notifications</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <p className="text-sm font-semibold">Email Updates</p>
                <div className="relative inline-block w-12 h-7 rounded-full bg-white/20 cursor-not-allowed border-2 border-white/40">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 rounded-full bg-white"></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <p className="text-sm font-semibold">Push Notifications</p>
                <div className="relative inline-block w-12 h-7 rounded-full bg-white/20 cursor-not-allowed border-2 border-white/40">
                  <div className="absolute left-0.5 top-0.5 w-5 h-5 rounded-full bg-white/50"></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <p className="text-sm font-semibold">Achievement Alerts</p>
                <div className="relative inline-block w-12 h-7 rounded-full bg-white/20 cursor-not-allowed border-2 border-white/40">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 rounded-full bg-white"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <Button className="bg-[#58CC02] hover:bg-[#58CC02]/90 text-white font-bold rounded-2xl px-12 h-12 text-base shadow-lg" disabled>
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
