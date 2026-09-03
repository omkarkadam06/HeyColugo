// import { useNavigate } from 'react-router-dom';
// import { ArrowLeft } from 'lucide-react';

// export default function Explore() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-base-100 flex flex-col items-center p-6">
      
    
//       <div className="w-full max-w-4xl flex items-center mb-8">
//         <button 
//           onClick={() => navigate(-1)} 
//           className="flex items-center gap-2 text-neutral/60 hover:text-neutral transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5" />
//           <span>Back</span>
//         </button>
//       </div>

//       <div className="text-center mb-8">
//         <h1 className="text-3xl font-bold text-neutral mb-2">HeyColugo Platform Tour</h1>
//         <p className="text-neutral/60">Learn how to schedule tests, track growth, and master your subjects.</p>
//       </div>

      
//       <div className="w-full max-w-4xl aspect-video bg-neutral/10 rounded-2xl overflow-hidden shadow-xl border border-neutral/10">
  
//         <iframe 
//           className="w-full h-full"
//           src="/assets/Tour.mp4"
//           title="HeyColugo Video Tour" 
//           frameBorder="0" 
//           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
//           allowFullScreen
//         ></iframe>
//       </div>

//     </div>
//   );
// }





// new stsrt


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PlayCircle, Play } from 'lucide-react';

export default function Explore() {
  const navigate = useNavigate();

  // 👇 1. UPDATE YOUR YOUTUBE VIDEOS HERE
  // You can find the Video ID in the YouTube URL (e.g., v=THIS_IS_THE_ID)
 
  const [playlist] = useState([
      { id: "U-5G98GwcDI", title: "Complete Platform Tour & Features Walkthrough" },
    { id: "duwpeetwA-o", title: "Welcome to HeyColugo!" }
   
    // { id: "JGwWNGJdvx8", title: "Understanding Your Growth Tree" },
    // { id: "3JZ_D3ELwOQ", title: "Mastering the AI Evaluation Tool" },
    // { id: "V-_O7nl0Ii0", title: "Taking Mindful Breaks Effectively" }
  ]);

  // Set the first video as the default playing video
  const [activeVideo, setActiveVideo] = useState(playlist[0]);

  return (
    <div 
      className="min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8 relative bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background2.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG1.webp')]"
    >
      
      {/* --- Top Navigation & Logo --- */}
      <div className="w-full max-w-6xl flex items-center justify-between mb-6 sm:mb-8 md:mb-10 relative z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-1.5 sm:gap-2 text-neutral-600 hover:text-neutral-900 bg-white/60 hover:bg-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-[14px] sm:rounded-[16px] backdrop-blur-md border border-neutral-200/50 shadow-sm transition-all duration-300 group"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Back</span>
        </button>
      </div>

      {/* --- Header Section --- */}
      <div className="text-center mb-6 sm:mb-8 md:mb-10 relative z-10 px-2 w-full max-w-2xl">
        <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#5B7B5B]/10 border border-[#5B7B5B]/20 text-[#5B7B5B] px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-3 sm:mb-4 shadow-sm">
          {/* 🌟 Logo Integration */}
          <img 
            src="/assets/Logos/HeyColugoLogo.webp" 
            alt="HeyColugo Logo" 
            className="h-16 sm:h-16 object-contain drop-shadow-sm rounded-full" 
          />
          <PlayCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Platform Guide
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-2 sm:mb-3 tracking-tight">
          HeyColugo Tour
        </h1>
        <p className="text-[11px] sm:text-sm md:text-base text-neutral-500 font-medium leading-relaxed max-w-lg mx-auto">
          Learn how to schedule tests, track your growth, and master your subjects in our calm study sanctuary.
        </p>
      </div>

      {/* --- Responsive Video & Playlist Container --- */}
      {/* Expanded to max-w-6xl to fit the side-by-side layout elegantly */}
      <div className="w-full max-w-6xl relative z-10">
        
        {/* 🌟 Premium Glass Wrapper (Holds both Player and Playlist) */}
        <div className="bg-white/40 backdrop-blur-md p-2.5 sm:p-4 md:p-5 rounded-[20px] sm:rounded-[32px] border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col lg:flex-row gap-4 transition-shadow duration-500">
          
          {/* Left: Video Player */}
          <div className="w-full lg:w-2/3 aspect-video bg-neutral-900 rounded-[14px] sm:rounded-[24px] overflow-hidden shadow-inner relative ring-1 ring-neutral-900/5 shrink-0">
            <iframe 
              className="w-full h-full absolute inset-0"
              // Adding ?autoplay=1 automatically plays the video when selected
              src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
              title={activeVideo.title}
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>

          {/* Right/Bottom: Playlist Menu */}
          <div className="w-full lg:w-1/3 flex flex-col gap-2 bg-white/50 backdrop-blur-sm rounded-[14px] sm:rounded-[24px] p-3 sm:p-4 border border-white/60 max-h-[250px] lg:max-h-none overflow-y-auto hide-scroll">
            <h3 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1 px-1">Up Next</h3>
            
            <div className="flex flex-col gap-2">
              {playlist.map((video, index) => {
                const isPlaying = activeVideo.id === video.id;
                
                return (
                  <button
                    key={video.id}
                    onClick={() => setActiveVideo(video)}
                    className={`flex items-center gap-3 p-3 rounded-[12px] sm:rounded-[16px] text-left transition-all duration-300 w-full group
                      ${isPlaying 
                        ? 'bg-white shadow-sm border border-[#5B7B5B]/30' 
                        : 'hover:bg-white/70 border border-transparent hover:border-white/80'
                      }`}
                  >
                    {/* Number / Play Icon Indicator */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300
                      ${isPlaying ? 'bg-[#5B7B5B]/10 text-[#5B7B5B]' : 'bg-neutral-100/50 text-neutral-400 group-hover:bg-neutral-200/50'}`}>
                      {isPlaying ? <Play className="w-3.5 h-3.5 fill-current" /> : <span className="text-[10px] font-bold">{index + 1}</span>}
                    </div>
                    
                    {/* Video Title */}
                    <p className={`text-[11px] sm:text-xs font-semibold leading-tight line-clamp-2
                      ${isPlaying ? 'text-neutral-900' : 'text-neutral-600 group-hover:text-neutral-900'}`}>
                      {video.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>

    </div>
  );
}