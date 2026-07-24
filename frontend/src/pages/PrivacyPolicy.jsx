import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Database, Eye, Lock, Share2, 
  UserCog, Mail, Printer, ChevronRight, FileText
} from 'lucide-react';

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('introduction');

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
      id: 'introduction',
      icon: FileText,
      title: '1. Introduction',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>
            Welcome to <strong>heyColugo Education</strong>. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us.
          </p>
          <p>
            This Privacy Policy applies to all information collected through our platform, including our Student Analytics, Test Builder, and Growth Tree Engine services, as well as any related services, sales, marketing, or events.
          </p>
        </div>
      )
    },
    {
      id: 'collection',
      icon: Database,
      title: '2. Information We Collect',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>We collect personal information that you voluntarily provide to us when you register on the platform. The personal information that we collect depends on the context of your interactions with us and the platform.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Personal Info:</strong> Names, email addresses, grade levels, and school affiliations.</li>
            <li><strong>Performance Data:</strong> Test scores, subject proficiency, time taken on assessments, and interactions with the Growth Tree Engine.</li>
            <li><strong>Feedback Data:</strong> Responses, moods, and reviews submitted through our feedback portal.</li>
          </ul>
        </div>
      )
    },
    {
      id: 'usage',
      icon: Eye,
      title: '3. How We Use Your Information',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>We use personal information collected via our platform for a variety of educational and operational purposes described below:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>To generate personalized test papers and study materials.</li>
            <li>To track and visualize academic progress via the Growth Tree Engine.</li>
            <li>To identify learning gaps and suggest interventions to educators.</li>
            <li>To respond to user inquiries and offer administrative support.</li>
          </ul>
        </div>
      )
    },
    {
      id: 'security',
      icon: Lock,
      title: '4. Data Security',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>
            We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. All student data, test scores, and analytics are encrypted both in transit and at rest.
          </p>
          <div className="bg-green-50 border border-green-200 p-4 rounded-xl text-green-800 mt-4">
            <ShieldCheck className="w-5 h-5 mb-2 text-green-600" />
            <strong>Commitment to Student Privacy:</strong> We strictly adhere to educational data protection standards. We do not use student data for targeted advertising, nor do we sell student data to third-party data brokers.
          </div>
        </div>
      )
    },
    {
      id: 'sharing',
      icon: Share2,
      title: '5. Sharing Your Information',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We may share your data with:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Educators & Administrators:</strong> Teachers and school admins linked to your account can view performance analytics and test results.</li>
            <li><strong>Parents/Guardians:</strong> Authorized parents or guardians can view growth and academic progress.</li>
            <li><strong>Legal Obligations:</strong> We may disclose your information where we are legally required to do so.</li>
          </ul>
        </div>
      )
    },
    {
      id: 'rights',
      icon: UserCog,
      title: '6. Your Privacy Rights',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>Depending on your location and applicable educational laws, you may have the following rights regarding your personal information:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>The right to request access and obtain a copy of your personal information.</li>
            <li>The right to request rectification or erasure of inaccurate data.</li>
            <li>The right to restrict the processing of your personal information.</li>
          </ul>
          <p>To make such a request, please use the contact details provided below. We will consider and act upon any request in accordance with applicable data protection laws.</p>
        </div>
      )
    },
    {
      id: 'contact',
      icon: Mail,
      title: '7. Contact Us',
      content: (
        <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
          <p>If you have questions or comments about this notice, you may email our Data Protection Officer or contact us by post at:</p>
          <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
            <p className="font-bold text-neutral-900">heyColugo Education</p>
            <p>Data Privacy Officer</p>
            <p>support@heycolugo.com</p>
            <p>Pune, Maharashtra, India</p>
          </div>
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
              <ShieldCheck className="w-8 h-8 text-[#5B7B5B]" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-neutral-900">Privacy Policy</h1>
            </div>
            <p className="text-sm text-neutral-500">Last updated: July 24, 2026</p>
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
                onMouseEnter={() => setActiveSection(section.id)} // Updates sidebar subtly on scroll/hover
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

      {/* PRINT STYLES - Added inline to ensure it looks good when printed */}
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