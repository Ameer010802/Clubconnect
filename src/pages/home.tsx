import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { Music, Users, MessageSquare, Zap, MapPin, Star, ShieldCheck, ArrowRight, Play } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import { useConvexAuth } from "convex/react"

export function HomePage() {
  const { isAuthenticated } = useConvexAuth()
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      toast.error("Please enter your email")
      return
    }
    toast.success("Welcome to the inner circle! We'll be in touch.")
    setEmail("")
  }

  const features = [
    {
      icon: <MapPin className="h-6 w-6 text-purple-500" />,
      title: "Discover Venues",
      description: "Find the hottest spots with real-time crowd data and vibe checks."
    },
    {
      icon: <Users className="h-6 w-6 text-pink-500" />,
      title: "Join VIP Groups",
      description: "Connect with others heading to the same club. Split tables or just meet up."
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-cyan-500" />,
      title: "Chat Real-Time",
      description: "Talk to people already at the venue or those on their way."
    },
    {
      icon: <Zap className="h-6 w-6 text-yellow-500" />,
      title: "Skip the Line",
      description: "Exclusive guestlist access and digital bottle service booking."
    }
  ]

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-purple-500/30 overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Music className="text-white h-5 w-5" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">ClubConnect</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/feed">
            <Button variant="ghost" className="text-neutral-400 hover:text-white hover:bg-white/5 hidden sm:flex font-bold">
              Demo App
            </Button>
          </Link>
          <Link to={isAuthenticated ? "/feed" : "/login"}>
            <Button className="bg-white text-black hover:bg-neutral-200 font-bold rounded-full px-6">
              {isAuthenticated ? "Open App" : "Join Now"}
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-pink-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex flex-col items-center gap-4 mb-8">
              <Badge variant="outline" className="border-purple-500/50 text-purple-400 bg-purple-500/5 backdrop-blur-sm px-6 py-1.5 text-xs font-bold tracking-widest uppercase">
                Early Access • Summer 2024
              </Badge>
              <Link to="/feed">
                <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-full px-6 py-2 h-auto text-xs font-bold uppercase tracking-widest group">
                  <Play className="mr-2 h-3 w-3 fill-current group-hover:scale-110 transition-transform" />
                  Enter App (Demo)
                </Button>
              </Link>
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] uppercase">
              Own the Night. <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 animate-gradient-x">
                Connect Before the Club.
              </span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
              Discover venues, join party groups, and meet your crowd before you even arrive. The nightlife revolution starts in your pocket.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-lg mx-auto"
          >
            {isAuthenticated ? (
              <Link to="/feed">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black h-16 px-12 rounded-[2rem] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/20 uppercase tracking-wider text-xl">
                  Open App <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 p-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-2xl focus-within:border-purple-500/50 transition-colors">
                <Input
                  type="email"
                  placeholder="Drop your email here"
                  className="bg-transparent border-none focus-visible:ring-0 text-white placeholder:text-neutral-500 h-14 px-6 text-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black h-14 px-10 rounded-[1.5rem] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/20 uppercase tracking-wider">
                  Join Waitlist
                </Button>
              </form>
            )}
            <p className="text-[10px] sm:text-xs text-neutral-500 mt-6 flex items-center justify-center gap-2 font-bold tracking-wide uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-green-500" /> No spam. Just exclusive early access & perks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="text-center mb-20 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">The VIP Experience</h2>
          <p className="text-neutral-400 font-medium text-lg">Everything you need for an unforgettable night out.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-neutral-900/50 border-white/5 backdrop-blur-sm hover:bg-neutral-900 transition-all group cursor-default h-full border-b-2 hover:border-b-purple-500">
                <CardHeader>
                  <div className="mb-6 p-4 rounded-2xl bg-neutral-800 w-fit group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-xl">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-white text-2xl font-black uppercase tracking-tight">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-neutral-400 text-lg leading-relaxed font-medium">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Proof / Testimonial */}
      <section className="py-32 px-6 border-y border-white/5 bg-neutral-950/80 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/10 rounded-full blur-[100px]" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1.5 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-yellow-500 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
            ))}
          </div>
          <blockquote className="text-3xl md:text-5xl font-black mb-12 italic leading-tight tracking-tight uppercase">
            "The best way to coordinate with the squad since group chats were invented. <span className="text-purple-500">Game changer.</span>"
          </blockquote>
          <div className="flex items-center justify-center gap-5">
            <div className="h-16 w-16 rounded-2xl bg-neutral-800 border-2 border-purple-500/30 overflow-hidden rotate-3">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <p className="font-black text-xl uppercase tracking-tight">Alex Rivera</p>
              <p className="text-sm font-bold text-neutral-500 uppercase tracking-widest">Nightlife Influencer</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-purple-600/20" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-8xl font-black mb-12 uppercase tracking-tighter">
            Ready to <br />
            <span className="text-purple-500">elevate</span> your nights?
          </h2>
          
          <div className="flex flex-col items-center gap-8">
            <Link to={isAuthenticated ? "/feed" : "/login"}>
              <Button size="lg" className="bg-white text-black hover:bg-neutral-200 font-black px-12 h-16 rounded-[2rem] group transition-all text-xl uppercase tracking-tighter hover:scale-105 active:scale-95 shadow-2xl shadow-white/10">
                {isAuthenticated ? "Open App" : "Get Started Now"} <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-neutral-500 text-sm font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-purple-400 transition-colors">Instagram</a>
              <a href="#" className="hover:text-pink-400 transition-colors">TikTok</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>

          <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 grayscale opacity-50">
              <div className="h-6 w-6 rounded-lg bg-white flex items-center justify-center">
                <Music className="text-black h-4 w-4" />
              </div>
              <span className="text-sm font-black tracking-tighter uppercase">ClubConnect</span>
            </div>
            <p className="text-neutral-600 text-[10px] font-bold uppercase tracking-[0.2em]">
              © 2024 ClubConnect Inc. Engineered for the night.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
