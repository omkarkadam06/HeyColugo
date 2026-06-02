export default function ElevatedCard({ title, children }) {
  return (
    <div className="bg-base-200 rounded-xl p-6 shadow-sm border border-mist-green/50">
      <h2 className="text-xl font-semibold text-neutral mb-4">{title}</h2>
      <div className="text-neutral/80">
        {children}
      </div>
    </div>
  );
}