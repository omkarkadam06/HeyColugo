import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Explore() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-base-100 flex flex-col items-center p-6">
      
      {/* Top Navigation / Back Button */}
      <div className="w-full max-w-4xl flex items-center mb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-neutral/60 hover:text-neutral transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-neutral mb-2">HeyColugo Platform Tour</h1>
        <p className="text-neutral/60">Learn how to schedule tests, track growth, and master your subjects.</p>
      </div>

      {/* Responsive Video Container (16:9 Aspect Ratio) */}
      <div className="w-full max-w-4xl aspect-video bg-neutral/10 rounded-2xl overflow-hidden shadow-xl border border-neutral/10">
        {/* Replace the src with your actual YouTube, Vimeo, or MP4 link */}
        <iframe 
          className="w-full h-full"
          src="https://www.youtube.com/embed/aqz-KE-bpKQ"
          title="HeyColugo Video Tour" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>

    </div>
  );
}