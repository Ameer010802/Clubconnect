import { useState } from "react";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MapPin, 
  Home, 
  Search, 
  MessageSquare, 
  User, 
  Zap,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Link } from "react-router";
import { useConvexAuth, useQuery } from "convex/react";
import { api } from "@convex/api";

export default function FeedPage() {
  const { isAuthenticated } = useConvexAuth();
  const clubs = useQuery(api.clubs.list);
  const [activeTab, setActiveTab] = useState("feed");

  // Mock attendees for display (since we don't have real attendee data yet)
  const mockAttendees = [
    { id: "a1", avatar: "https://i.pravatar.cc/150?u=a1" },
    { id: "a2", avatar: "https://i.pravatar.cc/150?u=a2" },
    { id: "a3", avatar: "https://i.pravatar.cc/150?u=a3" },
  ];

  if (clubs === undefined) {
    return (
      <div className="h-screen w-full bg-black text-white flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-purple-500 animate-spin" />
      </div>
    );
  }

  if (clubs.length === 0) {
    return (
      <div className="h-screen w-full bg-black text-white flex flex-col items-center justify-center p-6 text-center">
        <p className="text-neutral-400 mb-4">No clubs yet. Add some from the admin panel!</p>
        <Link to="/admin">
          <Button className="bg-purple-600 hover:bg-purple-500">Go to Admin</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-black text-white overflow-hidden flex flex-col relative">
      {/* Feed Container */}
      <div className="flex-1 overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
        {clubs.map((club) => (
          <div 
            key={club._id} 
            className="h-screen w-full relative snap-start flex flex-col justify-end pb-24 px-4"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src={club.imageUrl} 
                alt={club.name} 
                className="h-full w-full object-cover opacity-80"
              />
              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 flex justify-between items-end gap-4">
              {/* Left Side: Info */}
              <div className="flex-1 max-w-[75%] space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Link to="/event" className="block space-y-1 group/info">
                  <h2 className="text-3xl font-bold tracking-tight drop-shadow-lg group-hover/info:text-purple-400 transition-colors">
                    {club.name}
                  </h2>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary-foreground/90">
                    <span className="px-2 py-0.5 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                      {club.vibe}
                    </span>
                    <div className="flex items-center gap-1 opacity-80">
                      <MapPin className="h-3 w-3" />
                      {club.distance}
                    </div>
                  </div>
                </Link>
                <p className="text-sm text-gray-300 line-clamp-2 drop-shadow-md">
                  {club.description}
                </p>
                
                {/* Join VIP Button */}
                <Link to={isAuthenticated ? `/chat?groupId=${club._id}` : "/login"} className="block">
                  <Button 
                    className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl py-6 shadow-[0_0_20px_rgba(168,85,247,0.4)] group transition-all"
                  >
                    <Zap className="mr-2 h-4 w-4 fill-current group-hover:scale-110 transition-transform" />
                    Join VIP Group
                  </Button>
                </Link>
              </div>

              {/* Right Side: Actions */}
              <div className="flex flex-col items-center gap-6 pb-2">
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10 group-hover:bg-red-500/20 transition-colors">
                    <Heart className="h-6 w-6 group-hover:fill-red-500 group-hover:text-red-500 transition-colors" />
                  </div>
                  <span className="text-xs font-semibold">1.2k</span>
                </div>

                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-semibold">42</span>
                </div>

                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                    <Share2 className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-semibold">Share</span>
                </div>

                {/* Attendees Avatars */}
                <div className="flex flex-col items-center gap-2 mt-2">
                  <div className="flex -space-x-3">
                    {mockAttendees.map((person) => (
                      <Avatar key={person.id} className="border-2 border-black w-8 h-8">
                        <AvatarImage src={person.avatar} />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Who's going
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Bottom Navigation */}
      <nav className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-2 flex items-center justify-around z-50">
        <button 
          onClick={() => setActiveTab("feed")}
          className={cn(
            "p-3 rounded-2xl transition-all flex flex-col items-center gap-1",
            activeTab === "feed" ? "bg-white text-black" : "text-gray-400 hover:text-white"
          )}
        >
          <Home className="h-5 w-5" />
        </button>
        <button 
          onClick={() => setActiveTab("search")}
          className={cn(
            "p-3 rounded-2xl transition-all flex flex-col items-center gap-1",
            activeTab === "search" ? "bg-white text-black" : "text-gray-400 hover:text-white"
          )}
        >
          <Search className="h-5 w-5" />
        </button>
        <button 
          onClick={() => setActiveTab("messages")}
          className={cn(
            "p-3 rounded-2xl transition-all flex flex-col items-center gap-1",
            activeTab === "messages" ? "bg-white text-black" : "text-gray-400 hover:text-white"
          )}
        >
          <MessageSquare className="h-5 w-5" />
        </button>
        <button 
          onClick={() => setActiveTab("profile")}
          className={cn(
            "p-3 rounded-2xl transition-all flex flex-col items-center gap-1",
            activeTab === "profile" ? "bg-white text-black" : "text-gray-400 hover:text-white"
          )}
        >
          <User className="h-5 w-5" />
        </button>
      </nav>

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
  );
}
