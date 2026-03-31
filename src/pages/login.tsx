import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Music, Apple, Mail, Lock } from "lucide-react"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
import { useAuthActions } from "@convex-dev/auth/react"
import { useState } from "react"

export default function LoginPage() {
  const { signIn } = useAuthActions()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      if (isSignUp) {
        await signIn("password", { email, password, flow: "signUp" })
        toast.success("Account created! Welcome to the night.")
      } else {
        await signIn("password", { email, password, flow: "signIn" })
        toast.success("Welcome back to the night!")
      }
      navigate("/feed")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Authentication failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center px-6 pt-20 pb-10 font-sans selection:bg-purple-500/30">
      <div className="w-full max-w-md flex flex-col h-full">
        {/* Logo */}
        <div className="flex flex-col items-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)]">
            <Music className="text-white h-8 w-8" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter uppercase">ClubConnect</h1>
          <p className="text-neutral-400 font-medium text-center">Your gateway to the city's most exclusive nights.</p>
        </div>

        {/* Social Login */}
        <div className="space-y-3 mb-8">
          <Button 
            variant="outline" 
            className="w-full h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold gap-3 transition-all active:scale-[0.98]"
            onClick={() => toast.info("Apple Login coming soon")}
          >
            <Apple className="h-5 w-5 fill-current" />
            Continue with Apple
          </Button>
          <Button 
            variant="outline" 
            className="w-full h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold gap-3 transition-all active:scale-[0.98]"
            onClick={() => toast.info("Google Login coming soon")}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>
        </div>

        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-black px-4 text-neutral-500 font-bold tracking-widest">Or with email</span>
          </div>
        </div>

        {/* Email Form */}
        <form onSubmit={handleAuth} className="space-y-4 mb-8">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-neutral-400 font-bold uppercase text-[10px] tracking-widest ml-1">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
              <Input 
                id="email" 
                name="email"
                type="email" 
                placeholder="name@example.com" 
                className="h-14 pl-12 rounded-2xl border-white/10 bg-white/5 focus:border-purple-500/50 focus:ring-0 transition-colors"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" title="Password" className="text-neutral-400 font-bold uppercase text-[10px] tracking-widest ml-1">Password</Label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
              <Input 
                id="password" 
                name="password"
                type="password" 
                placeholder="••••••••" 
                className="h-14 pl-12 rounded-2xl border-white/10 bg-white/5 focus:border-purple-500/50 focus:ring-0 transition-colors"
                required
              />
            </div>
          </div>
          <Button 
            type="submit" 
            disabled={isLoading}
            className="w-full h-14 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black uppercase tracking-wider shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? "Processing..." : (isSignUp ? "Create Account" : "Sign In")}
          </Button>
        </form>

        <div className="mt-auto text-center">
          <p className="text-neutral-500 text-sm font-medium">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button 
              onClick={() => setIsSignUp(!isSignUp)} 
              className="text-purple-400 font-bold hover:underline"
            >
              {isSignUp ? "Sign In" : "Create Account"}
            </button>
          </p>
          <div className="mt-8">
             <Link to="/" className="text-neutral-600 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">
              Back to Home
             </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
