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



import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PlayCircle } from 'lucide-react';

export default function Explore() {
  const navigate = useNavigate();

  return (
    <div 
      className="min-h-screen   flex flex-col items-center p-4 sm:p-6 md:p-8 relative bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background2.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG1.webp')]"
      // 👇 Replace 'bg-explore.webp' with your actual nature/study background image path
       
    >
      
      {/* 🌟 Glassmorphism Overlay (Ensures text is always readable over any background) */}
      {/* <div className="absolute inset-0 bg-[#FDFBF7]/85 backdrop-blur-[4px]"></div> */}

      {/* --- Top Navigation & Logo --- */}
      <div className="w-full max-w-5xl flex items-center justify-between mb-6 sm:mb-8 md:mb-10 relative z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-1.5 sm:gap-2 text-neutral-600 hover:text-neutral-900 bg-white/60 hover:bg-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-[14px] sm:rounded-[16px] backdrop-blur-md border border-neutral-200/50 shadow-sm transition-all duration-300 group"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Back</span>
        </button>

   
      </div>

      {/* --- Header Section --- */}
      <div className="text-center  mb-6 sm:mb-8 md:mb-10 relative z-10 px-2 w-full max-w-2xl">

    
        <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#5B7B5B]/10 border border-[#5B7B5B]/20 text-[#5B7B5B] px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-3 sm:mb-4 shadow-sm">
                 {/* 🌟 Logo Integration */}
        <img 
          src="/assets/Logos/HeyColugoLogo.webp" // 👇 Adjust this to match your actual logo file name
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

      {/* --- Responsive Video Container --- */}
      <div className="w-full max-w-4xl relative z-10">
        {/* 🌟 Premium Glass Wrapper */}
        <div className="bg-white/40 backdrop-blur-md p-2.5 sm:p-4 md:p-5 rounded-[20px] sm:rounded-[32px] border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(91,123,91,0.1)] transition-shadow duration-500">
          
          {/* Inner Video Frame */}
          <div className="w-full aspect-video bg-neutral-900 rounded-[14px] sm:rounded-[24px] overflow-hidden shadow-inner relative ring-1 ring-neutral-900/5">
            <iframe 
              className="w-full h-full absolute inset-0"
              src="/assets/Tour.mp4"
              title="HeyColugo Video Tour" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
          
        </div>
      </div>

    </div>
  );
}