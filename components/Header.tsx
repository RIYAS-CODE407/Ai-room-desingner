'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Sparkles, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900">
                AI Room Designer
              </span>
            </div>
          </button>

          <nav className="flex items-center gap-3">
            {!isHome && (
              <Button
                variant="ghost"
                className="text-slate-600 hover:text-slate-900"
                onClick={() => router.push('/')}
              >
                <Home className="w-5 h-5 mr-2" />
                Home
              </Button>
            )}

            {isHome && (
              <Button
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
                onClick={() => router.push('/editor')}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Try It Free
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
