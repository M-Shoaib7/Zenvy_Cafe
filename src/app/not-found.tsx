import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D0604] flex items-center justify-center px-4 text-center">
      <div>
        <p className="section-label mb-4">404 · NOT FOUND</p>
        <h1 className="font-['Playfair_Display'] text-6xl font-bold text-[#F5ECD7] mb-4">
          Lost your way?
        </h1>
        <p className="text-[#9E8A72] text-lg mb-8">
          Even the best explorers sometimes take a wrong turn.
        </p>
        <Link href="/" className="px-8 py-4 rounded-full bg-[#C9A84C] text-[#0D0604] font-bold hover:bg-[#E8C96A] transition-all">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
