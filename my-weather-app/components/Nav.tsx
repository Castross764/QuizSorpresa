import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="bg-white shadow-sm p-4">
      <div className="max-w-4xl mx-auto flex items-center gap-6">
        <Link href="/" className="font-semibold text-lg">Inicio</Link>
        <Link href="/favoritos" className="text-slate-600 hover:underline">Favoritos</Link>
        <Link href="/sobre" className="text-slate-600 hover:underline">Sobre la app</Link>
      </div>
    </nav>
  );
}