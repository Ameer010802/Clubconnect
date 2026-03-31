import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Star, 
  Share2, 
  Heart, 
  Info, 
  Ticket,
  ChevronRight,
  Music
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Link } from "react-router"
import { toast } from "sonner"
import { motion } from "framer-motion"

export default function EventPage() {
  const attendees = [
    { id: "a1", avatar: "https://i.pravatar.cc/150?u=a1" },
    { id: "a2", avatar: "https://i.pravatar.cc/150?u=a2" },
    { id: "a3", avatar: "https://i.pravatar.cc/150?u=a3" },
    { id: "a4", avatar: "https://i.pravatar.cc/150?u=a4" },
    { id: "a5", avatar: "https://i.pravatar.cc/150?u=a5" },
    { id: "a6", avatar: "https://i.pravatar.cc/150?u=a6" },
  ]

  const handleRSVP = () => {
    toast.success("You're on the list! See you there.")
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500/30 overflow-x-hidden pb-32">
      {/* Hero Header */}
      <div className="relative h-[45vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          src="https://images.unsplash.com/photo-1514525253361-bee8718a34a1?auto=format&fit=crop&q=80&w=1000" 
          alt="The Electric Den" 
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        {/* Top Buttons */}
        <div className="absolute top-6 left-4 right-4 flex items-center justify-between">
          <Link to="/feed">
            <Button variant="ghost" size="icon" className="bg-black/40 backdrop-blur-md rounded-full border border-white/10 hover:bg-black/60">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="bg-black/40 backdrop-blur-md rounded-full border border-white/10 hover:bg-black/60">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="bg-black/40 backdrop-blur-md rounded-full border border-white/10 hover:bg-black/60 group">
              <Heart className="h-5 w-5 group-hover:fill-red-500 group-hover:text-red-500 transition-colors" />
            </Button>
          </div>
        </div>

        {/* Content Floating Title */}
        <div className="absolute bottom-6 left-6 right-6 space-y-2">
          <Badge className="bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest text-[10px] py-1 px-3">
            Trending Tonight
          </Badge>
          <h1 className="text-4xl font-black tracking-tighter uppercase leading-none">The Electric Den</h1>
          <div className="flex items-center gap-2 text-neutral-400 font-bold text-sm uppercase tracking-widest">
            <Music className="h-4 w-4 text-purple-500" />
            EDM • House • Techno
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="px-6 py-8 space-y-8 max-w-md mx-auto">
        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-neutral-900/50 border border-white/5 p-4 rounded-2xl space-y-1">
            <div className="flex items-center gap-2 text-neutral-500 font-bold uppercase text-[10px] tracking-widest">
              <Calendar className="h-3 w-3 text-purple-500" /> Date
            </div>
            <p className="font-black text-sm uppercase tracking-tight">Today, Mar 31</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-4 rounded-2xl space-y-1">
            <div className="flex items-center gap-2 text-neutral-500 font-bold uppercase text-[10px] tracking-widest">
              <Clock className="h-3 w-3 text-purple-500" /> Time
            </div>
            <p className="font-black text-sm uppercase tracking-tight">10:00 PM - 4:00 AM</p>
          </div>
        </div>

        {/* Location Card */}
        <div className="bg-neutral-900/50 border border-white/5 p-4 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-neutral-900 transition-colors">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="font-black text-sm uppercase tracking-tight">Downtown Arts District</p>
              <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">1248 Neon Way, NY</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-neutral-700 group-hover:text-white transition-colors" />
        </div>

        {/* Who's Going */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-black uppercase text-sm tracking-tight">
              <Users className="h-4 w-4 text-purple-500" /> Who's going
            </div>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">1.2k attending</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex -space-x-3">
              {attendees.map((person) => (
                <Avatar key={person.id} className="border-4 border-black w-12 h-12">
                  <AvatarImage src={person.avatar} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <div className="h-12 w-12 rounded-full border-4 border-black bg-neutral-900 flex items-center justify-center text-[10px] font-black text-neutral-400 uppercase tracking-tighter">
              +42
            </div>
          </div>
          <p className="text-neutral-400 text-sm font-medium leading-relaxed">
            Join the conversation in the <Link to="/chat" className="text-purple-400 hover:underline">VIP Group Chat</Link> to connect with other attendees before you arrive.
          </p>
        </div>

        <Separator className="bg-white/5" />

        {/* Description */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-black uppercase text-sm tracking-tight">
            <Info className="h-4 w-4 text-purple-500" /> About the night
          </div>
          <p className="text-neutral-400 text-sm font-medium leading-relaxed">
            Experience the city's most immersive sound system and laser show. Tonight: DJ Nova takes over the main floor with a special 4-hour set. 
            Expect high energy, exclusive remixes, and a crowd that knows how to party.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Badge variant="outline" className="border-white/10 text-neutral-400 font-bold text-[10px] uppercase tracking-widest">Dress Code: Avant-Garde</Badge>
            <Badge variant="outline" className="border-white/10 text-neutral-400 font-bold text-[10px] uppercase tracking-widest">21+ Only</Badge>
            <Badge variant="outline" className="border-white/10 text-neutral-400 font-bold text-[10px] uppercase tracking-widest">Valet Parking</Badge>
          </div>
        </div>

        {/* Rating */}
        <div className="bg-neutral-900/50 border border-white/5 p-6 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-black text-2xl uppercase tracking-tighter">4.8</p>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
          </div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest text-right">
            Based on 850+ <br /> vibe checks
          </p>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black to-transparent z-50">
        <div className="max-w-md mx-auto">
          <Button 
            onClick={handleRSVP}
            className="w-full h-16 rounded-[1.5rem] bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black uppercase tracking-widest shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
          >
            <Ticket className="h-6 w-6" />
            Get Tickets / RSVP
          </Button>
        </div>
      </div>
    </div>
  )
}
