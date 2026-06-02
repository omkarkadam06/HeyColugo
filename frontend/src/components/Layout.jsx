import { Outlet } from 'react-router-dom';
import { Leaf } from 'lucide-react'; // Example Lucide icon

export default function Layout() {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Navigation Bar: #1F5C4A */}
      <nav className="bg-primary text-pale-cream p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Gold accent on the icon */}
          <Leaf className="text-accent w-6 h-6" />
          <span className="text-xl font-bold tracking-wide">HeyColugo</span>
        </div>
        <div className="space-x-4 text-sm font-medium">
          <button className="hover:text-accent transition-colors">Dashboard</button>
          <button className="hover:text-accent transition-colors">Tests</button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}