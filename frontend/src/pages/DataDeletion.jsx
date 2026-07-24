import React, { useState } from 'react';
import { 
  Trash2, ListChecks, DatabaseBackup, 
  Mail, Printer, ChevronRight, AlertTriangle, UserX
} from 'lucide-react';

export default function DataDeletion() {
  const [activeSection, setActiveSection] = useState('instructions');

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
      id: 'instructions',
      icon: ListChecks,
      title: '1. How to Delete Your Data',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>
            At <strong>heyColugo Education</strong>, you have full control over your personal data. If you wish to delete your account and all associated personal information, you can do so at any time using one of the following methods:
          </p>
          
          <div className="bg-neutral-50 p-5 rounded-xl border border-neutral-200 mt-4">
            <h4 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
              <UserX className="w-4 h-4" /> Method A: In-App Deletion (Recommended)
            </h4>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Log in to your heyColugo account.</li>
              <li>Navigate to your <strong>Profile Settings</strong> from the dashboard.</li>
              <li>Scroll down to the "Danger Zone" and click <strong>Delete Account</strong>.</li>
              <li>Follow the on-screen prompts to permanently erase your data.</li>
            </ol>
          </div>

          <div className="bg-neutral-50 p-5 rounded-xl border border-neutral-200 mt-4">
            <h4 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" /> Method B: Deletion via Email Request
            </h4>
            <p className="mb-2">Send an email to our support team from the email address associated with your account:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>To:</strong> privacy@heycolugo.com</li>
              <li><strong>Subject:</strong> Data Deletion Request</li>
              <li><strong>Body:</strong> Please state that you wish to permanently delete your account and all associated data.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'social-logins',
      icon: DatabaseBackup,
      title: '2. Disconnecting Social Logins (Google/Facebook)',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>If you created your account using a third-party login provider like Google or Facebook, deleting your heyColugo account will remove your data from our servers. However, you may also want to revoke our app's access from your social accounts.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>For Facebook:</strong> Go to your Facebook Settings & Privacy &gt; Settings &gt; Apps and Websites. Find "heyColugo Education" and click "Remove".</li>
            <li><strong>For Google:</strong> Go to your Google Account &gt; Security &gt; Third-party apps with account access. Find "heyColugo Education" and click "Remove Access".</li>
          </ul>
        </div>
      )
    },
    {
      id: 'scope',
      icon: Trash2,
      title: '3. What Gets Deleted',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>Upon verifying your deletion request, we will permanently erase the following information within 30 days:</p>
          <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-red-800 mt-4">
            <AlertTriangle className="w-5 h-5 mb-2 text-red-600" />
            <strong>Irreversible Action:</strong> Deletion is permanent and cannot be undone. You will lose access to:
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>Your personal profile and login credentials.</li>
              <li>All historical test scores and generated question papers.</li>
              <li>Your Growth Tree Engine progress and analytics.</li>
              <li>Saved preferences and communication history.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'retention',
      icon: DatabaseBackup,
      title: '4. Data Retention Exceptions',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>While we delete your personal profile and academic data, certain information may be retained to comply with legal obligations:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Anonymized Data:</strong> We may retain fully anonymized, aggregated performance metrics (stripped of all personal identifiers) to improve our educational algorithms.</li>
            <li><strong>Legal & Security:</strong> We may retain specific log records if required by law, to resolve active disputes, or to enforce our Terms of Service.</li>
          </ul>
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
              <Trash2 className="w-8 h-8 text-[#5B7B5B]" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-neutral-900">Data Deletion Instructions</h1>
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
            
            {/* Mobile Table of Contents */}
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