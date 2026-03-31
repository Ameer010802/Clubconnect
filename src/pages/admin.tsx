import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@convex/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, Plus, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function AdminPage() {
  const clubs = useQuery(api.clubs.list);
  const createClub = useMutation(api.clubs.create);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [vibe, setVibe] = useState("");
  const [location, setLocation] = useState("");
  const [distance, setDistance] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !imageUrl.trim() || !vibe.trim() || !location.trim() || !distance.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await createClub({
        name: name.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim(),
        vibe: vibe.trim(),
        location: location.trim(),
        distance: distance.trim(),
      });
      toast.success("Club created successfully!");
      setName("");
      setDescription("");
      setImageUrl("");
      setVibe("");
      setLocation("");
      setDistance("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create club");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link to="/feed">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-black uppercase tracking-tight">Admin Panel</h1>
        </div>

        {/* Add Club Form */}
        <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-tight flex items-center gap-2">
            <Plus className="h-5 w-5 text-purple-500" />
            Add New Club
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Name</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="The Electric Den"
                className="bg-neutral-800 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Description</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Experience the city's most immersive sound system..."
                className="bg-neutral-800 border-white/10 text-white min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Image URL</label>
              <Input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="bg-neutral-800 border-white/10 text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Vibe</label>
                <Input
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value)}
                  placeholder="EDM • High Energy"
                  className="bg-neutral-800 border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Location</label>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Downtown LA"
                  className="bg-neutral-800 border-white/10 text-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Distance (mock)</label>
              <Input
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="0.8 miles away"
                className="bg-neutral-800 border-white/10 text-white"
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-6 rounded-xl"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Club"
              )}
            </Button>
          </form>
        </div>

        {/* Existing Clubs */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-tight">Existing Clubs ({clubs?.length ?? 0})</h2>
          {!clubs ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 text-purple-500 animate-spin" />
            </div>
          ) : clubs.length === 0 ? (
            <div className="text-center py-8 text-neutral-500">
              <p className="text-sm">No clubs yet. Add one above!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {clubs.map((club) => (
                <div
                  key={club._id}
                  className="bg-neutral-900 border border-white/10 rounded-xl p-4 flex gap-4"
                >
                  <img
                    src={club.imageUrl}
                    alt={club.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate">{club.name}</h3>
                    <p className="text-xs text-purple-400">{club.vibe}</p>
                    <p className="text-xs text-neutral-500 mt-1 line-clamp-2">{club.description}</p>
                    <p className="text-[10px] text-neutral-600 mt-1">{club.location} • {club.distance}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
