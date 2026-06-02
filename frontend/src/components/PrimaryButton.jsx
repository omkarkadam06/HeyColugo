export default function PrimaryButton({ children, onClick }) {
  return (
    <button 
      onClick={onClick}
      className="bg-primary text-pale-cream px-6 py-2 rounded-lg font-medium hover:bg-soft-moss transition-colors shadow-sm"
    >
      {children}
    </button>
  );
}