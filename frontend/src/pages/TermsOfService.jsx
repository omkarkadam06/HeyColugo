import React, { useState } from 'react';
import { 
  Scale, UserCheck, BookOpen, ShieldAlert, 
  FileWarning, XOctagon, Printer, ChevronRight, Gavel
} from 'lucide-react';

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState('agreement');

  // Smooth scroll function for sidebar links
  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const sections = [
    {
      id: 'agreement',
      icon: Scale,
      title: '1. Agreement to Terms',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>
            These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and <strong>heyColugo Education</strong> ("we," "us" or "our"), concerning your access to and use of our web application and educational tools.
          </p>
          <p>
            By creating an account or accessing the platform, you agree that you have read, understood, and agree to be bound by all of these Terms of Service. If you do not agree with all of these terms, you are expressly prohibited from using the platform and must discontinue use immediately.
          </p>
        </div>
      )
    },
    {
      id: 'accounts',
      icon: UserCheck,
      title: '2. User Accounts & Responsibilities',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>To access our test libraries, analytics, and Growth Tree Engine, you may be required to register with the platform. You agree to keep your password confidential and will be responsible for all use of your account and password.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Accuracy:</strong> All registration information you submit must be true, accurate, current, and complete.</li>
            <li><strong>Minors:</strong> If you are a minor in the jurisdiction in which you reside, you must have the permission of, and be directly supervised by, your parent or guardian to use the platform.</li>
            <li><strong>Account Security:</strong> We reserve the right to remove, reclaim, or change a username you select if we determine it is inappropriate or obscene.</li>
          </ul>
        </div>
      )
    },
    {
      id: 'acceptable-use',
      icon: BookOpen,
      title: '3. Acceptable Use Policy',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>You may not access or use the platform for any purpose other than that for which we make it available. The platform may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.</p>
          <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-red-800 mt-4">
            <XOctagon className="w-5 h-5 mb-2 text-red-600" />
            <strong>Prohibited Activities include:</strong>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>Systematically retrieving data or test papers to create a competing database.</li>
              <li>Attempting to bypass, disable, or interfere with security-related features.</li>
              <li>Using the platform to cheat, falsify grades, or manipulate the Growth Tree Engine.</li>
              <li>Selling or transferring your educator/student profile to another person.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'intellectual-property',
      icon: Gavel,
      title: '4. Intellectual Property Rights',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>
            Unless otherwise indicated, the platform is our proprietary property. All source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the platform (collectively, the "Content") and the trademarks, service marks, and logos contained therein are owned or controlled by us.
          </p>
          <p>
            The auto-generated test papers, marking schemes, and analytical reports provided to you are licensed exclusively for your personal educational use (or use within your specific classroom/institution) and may not be resold or published publicly without permission.
          </p>
        </div>
      )
    },
    {
      id: 'disclaimers',
      icon: FileWarning,
      title: '5. Disclaimers & Limitations',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>
            The platform is provided on an as-is and as-available basis. You agree that your use of the platform and our services will be at your sole risk.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Auto-Generated Content:</strong> While our backend engine strives for high accuracy, we do not warrant that all auto-generated questions, solutions, or marking schemes are 100% error-free. Educators should review materials before assigning them.</li>
            <li><strong>Service Interruptions:</strong> We cannot guarantee the platform will be available at all times. We may experience hardware, software, or other problems resulting in interruptions, delays, or errors.</li>
          </ul>
        </div>
      )
    },
    {
      id: 'termination',
      icon: ShieldAlert,
      title: '6. Term and Termination',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>
            These Terms of Service shall remain in full force and effect while you use the platform. Without limiting any other provision of these terms, we reserve the right to, in our sole discretion and without notice or liability, deny access to and use of the platform to any person for any reason.
          </p>
          <p>
            If we terminate or suspend your account for any reason, you are prohibited from registering and creating a new account under your name, a fake or borrowed name, or the name of any third party.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F4] pb-24 lg:h-screen lg:overflow-hidden flex flex-col">
      
      {/* HEADER */}
      <header className="p-4 md:p-8 bg-white border-b border-mist-green/20 shrink-0">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Scale className="w-8 h-8 text-[#5B7B5B]" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-neutral-900">Terms of Service</h1>
            </div>
            <p className="text-sm text-neutral-500">Effective Date: July 24, 2026</p>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-neutral-200 rounded-xl text-sm font-bold text-neutral-600 hover:bg-neutral-50 hover:border-[#5B7B5B] transition-colors shadow-sm print:hidden"
          >
            <Printer className="w-4 h-4" /> Print Document
          </button>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 max-w-6xl mx-auto w-full flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* DESKTOP SIDEBAR NAVIGATION */}
        <aside className="hidden lg:flex w-72 flex-col p-8 border-r border-mist-green/20 overflow-y-auto print:hidden">
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Table of Contents</p>
          <nav className="space-y-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-medium transition-colors text-left ${
                  activeSection === section.id 
                    ? 'bg-[#F0F5F0] text-[#5B7B5B] font-bold' 
                    : 'text-neutral-600 hover:bg-white hover:text-neutral-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <section.icon className="w-4 h-4" />
                  <span className="truncate">{section.title}</span>
                </div>
                {activeSection === section.id && <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
          </nav>
        </aside>

        {/* POLICY CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth" id="policy-content">
          <div className="max-w-3xl mx-auto space-y-6 md:space-y-8">
            
            {/* Mobile Table of Contents (visible only on small screens) */}
            <div className="lg:hidden bg-white p-5 rounded-3xl border border-mist-green/20 shadow-sm mb-8 print:hidden">
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Jump to Section</p>
              <div className="flex flex-wrap gap-2">
                {sections.map((section) => (
                  <button
                    key={`mobile-${section.id}`}
                    onClick={() => scrollToSection(section.id)}
                    className="px-3 py-1.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs font-medium text-neutral-600 hover:bg-[#F0F5F0] hover:text-[#5B7B5B] hover:border-[#5B7B5B] transition-colors"
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Policy Sections Rendered as Cards */}
            {sections.map((section) => (
              <div 
                key={section.id} 
                id={section.id} 
                className="bg-white p-6 md:p-8 rounded-3xl border border-mist-green/20 shadow-sm scroll-mt-24 transition-all duration-300"
                onMouseEnter={() => setActiveSection(section.id)}
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-100">
                  <div className="p-2.5 bg-[#F0F5F0] text-[#5B7B5B] rounded-xl">
                    <section.icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-neutral-900">{section.title}</h2>
                </div>
                {section.content}
              </div>
            ))}

            <div className="text-center py-8">
              <p className="text-xs font-medium text-neutral-400">
                &copy; {new Date().getFullYear()} heyColugo Education. All rights reserved.
              </p>
            </div>
            
          </div>
        </main>
      </div>

      {/* PRINT STYLES */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { background: white !important; }
          #policy-content { overflow: visible !important; }
          .rounded-3xl { border-radius: 0 !important; border: none !important; box-shadow: none !important; margin-bottom: 2rem !important; padding: 0 !important; }
          .bg-[#F4F7F4] { background: white !important; }
        }
      `}} />

    </div>
  );
}