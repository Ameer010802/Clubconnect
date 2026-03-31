import { useState, useRef, useEffect } from "react"
import { 
  ArrowLeft, 
  Video, 
  Send, 
  MoreHorizontal, 
  Circle,
  Camera,
  Image as ImageIcon,
  Mic,
  Lock,
  Sparkles,
  CheckCircle2,
  Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Dialog, 
  DialogContent, 
  DialogTitle, 
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog"
import { Link, useSearchParams } from "react-router"
import { cn } from "@/lib/utils"
import { useQuery, useMutation, useConvexAuth } from "convex/react"
import { api } from "@convex/api"
import { toast } from "sonner"

export default function ChatPage() {
  const [searchParams] = useSearchParams()
  const groupId = searchParams.get("groupId") || "neon-nights"
  
  const { isAuthenticated, isLoading: authLoading } = useConvexAuth()
  const messages = useQuery(api.messages.list, { groupId })
  const currentUser = useQuery(api.users.current)
  const sendMessage = useMutation(api.messages.send)
  
  const [inputValue, setInputValue] = useState("")
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    try {
      await sendMessage({ text: inputValue, groupId })
      setInputValue("")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to send message")
    }
  }

  if (authLoading) {
    return (
      <div className="h-screen w-full bg-neutral-950 flex items-center justify-center">
        <Circle className="h-8 w-8 text-purple-500 animate-pulse" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="h-screen w-full bg-neutral-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center mb-6 border border-purple-500/20">
          <Lock className="h-10 w-10 text-purple-500" />
        </div>
        <h1 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">Access Denied</h1>
        <p className="text-neutral-400 max-w-xs mb-8">You must be logged in to view this VIP group.</p>
        <Link to="/login">
          <Button className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-6 rounded-full uppercase tracking-widest text-xs">
            Login to Access
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="h-screen w-full bg-neutral-950 text-white flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <header className="px-4 py-3 border-b border-white/5 bg-neutral-950/80 backdrop-blur-xl flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Link to="/feed">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full h-10 w-10">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div className="flex flex-col">
            <h2 className="font-black uppercase tracking-tight text-sm leading-tight">Neon Nights VIP</h2>
            <div className="flex items-center gap-1.5">
              <Circle className="h-2 w-2 fill-green-500 text-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">142 Online</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setIsUpgradeOpen(true)}
            className="hidden sm:flex border-purple-500/50 bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white rounded-full font-black text-[10px] uppercase tracking-widest gap-2 shadow-[0_0_10px_rgba(168,85,247,0.2)]"
          >
            <Video className="h-3 w-3" />
            Video Lounge (Pro)
          </Button>
          <Button variant="ghost" size="icon" className="text-neutral-400 hover:bg-white/10 rounded-full">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scrollbar-hide"
      >
        {!messages ? (
          <div className="flex flex-col items-center justify-center h-full space-y-4 opacity-50">
            <Circle className="h-6 w-6 text-purple-500 animate-pulse" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Syncing Encrypted Feed</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full space-y-2 opacity-30">
            <p className="text-xs font-bold uppercase tracking-widest">No messages yet</p>
            <p className="text-[10px] uppercase tracking-tighter">Be the first to start the vibe</p>
          </div>
        ) : (
          messages.map((msg: any) => {
            const isMe = currentUser?._id === msg.authorId
            const timestamp = new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            
            return (
              <div 
                key={msg._id} 
                className={cn(
                  "flex items-end gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300",
                  isMe ? "flex-row-reverse" : "flex-row"
                )}
              >
                {!isMe && (
                  <Avatar className="h-8 w-8 border border-white/10">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${msg.authorId}`} />
                    <AvatarFallback>{msg.author?.name?.[0] || "?"}</AvatarFallback>
                  </Avatar>
                )}
                
                <div className={cn(
                  "max-w-[75%] flex flex-col space-y-1",
                  isMe ? "items-end" : "items-start"
                )}
                >
                  {!isMe && (
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest ml-2">
                      {msg.author?.name || "Unknown"}
                    </span>
                  )}
                  <div className={cn(
                    "px-4 py-3 rounded-[1.25rem] text-sm font-medium leading-relaxed shadow-lg",
                    isMe 
                      ? "bg-purple-600 text-white rounded-br-none shadow-purple-500/20" 
                      : "bg-neutral-900 border border-white/5 text-neutral-200 rounded-bl-none"
                  )}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] font-bold text-neutral-600 uppercase tracking-tighter px-1">
                    {timestamp}
                  </span>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-neutral-950/80 backdrop-blur-xl border-t border-white/5 pb-8">
        <div className="flex items-center gap-2 max-w-md mx-auto bg-neutral-900 rounded-[1.5rem] p-1 border border-white/5 shadow-2xl focus-within:border-purple-500/50 transition-colors">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" className="text-neutral-400 hover:text-white rounded-full">
              <Camera className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-neutral-400 hover:text-white rounded-full">
              <ImageIcon className="h-5 w-5" />
            </Button>
          </div>
          
          <form onSubmit={handleSendMessage} className="flex-1 flex items-center">
            <Input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type a message..." 
              className="bg-transparent border-none focus-visible:ring-0 text-sm h-10 px-2"
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!inputValue.trim()}
              className={cn(
                "rounded-full h-10 w-10 transition-all",
                inputValue.trim() 
                  ? "bg-purple-600 text-white hover:bg-purple-500 shadow-lg shadow-purple-500/30" 
                  : "bg-neutral-800 text-neutral-500"
              )}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center justify-center gap-6 mt-4 opacity-40">
           <Button variant="ghost" size="sm" className="text-[10px] uppercase font-black tracking-widest text-neutral-400 hover:text-white">
             <Mic className="h-3 w-3 mr-1" /> Audio
           </Button>
           <Button 
             variant="ghost" 
             size="sm" 
             onClick={() => setIsUpgradeOpen(true)}
             className="text-[10px] uppercase font-black tracking-widest text-neutral-400 hover:text-white"
           >
             <Video className="h-3 w-3 mr-1" /> Lounge
           </Button>
         </div>
      </div>

      <Dialog open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen}>
        <DialogContent className="bg-neutral-950 border-white/10 text-white max-w-md p-0 overflow-hidden outline-none">
          <div className="relative">
            {/* Neon Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-purple-600/20 blur-[80px] -z-10 rounded-full" />
            
            <div className="p-8 space-y-6">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 mb-2 rotate-3 transform transition-transform hover:rotate-0">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <DialogTitle className="text-3xl font-black uppercase tracking-tighter italic">
                  Unlock VIP <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Video Lounge</span>
                </DialogTitle>
                <DialogDescription className="text-neutral-400 font-medium">
                  Experience the club before you even step outside.
                </DialogDescription>
              </div>

              <div className="space-y-4">
                {[
                  "See who's going before you arrive",
                  "Join live pre-game video calls",
                  "Skip the velvet rope"
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                    <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-tight text-neutral-200">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="bg-neutral-900/50 rounded-2xl p-6 border border-white/5 flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-neutral-500 line-through text-sm font-bold">$15/mo</span>
                  <div className="bg-purple-500/10 text-purple-400 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-purple-500/20">
                    Save 66%
                  </div>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">$4.99</span>
                  <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest">/ month</span>
                </div>
                <span className="text-pink-500 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">Limited Founders Rate</span>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <Button 
                  onClick={() => {
                    toast.success("Redirecting to checkout...")
                    setIsUpgradeOpen(false)
                  }}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black py-7 rounded-xl uppercase tracking-[0.2em] text-xs shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 border-none group cursor-pointer"
                >
                  <Zap className="h-4 w-4 mr-2 fill-white group-hover:animate-bounce" />
                  Upgrade to Pro
                </Button>
                <DialogClose asChild>
                  <Button variant="ghost" className="text-neutral-500 hover:text-white font-bold text-[10px] uppercase tracking-widest cursor-pointer">
                    Maybe later
                  </Button>
                </DialogClose>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <style dangerouslySetInnerHTML={{ __html: `

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  )
}
