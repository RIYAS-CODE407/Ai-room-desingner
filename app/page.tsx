'use client';

import { useRouter } from 'next/navigation';
import { Sparkles, Upload, Palette, Zap } from 'lucide-react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Interior Design</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 bg-clip-text text-transparent leading-tight">
              Transform Your Space
              <br />
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                In Seconds
              </span>
            </h1>

            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Upload a photo of your room and watch AI redesign it in your favorite style.
              Modern, minimalist, luxury, or any aesthetic you dream of.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                onClick={() => router.push('/editor')}
              >
                <Upload className="w-5 h-5 mr-2" />
                Start Designing
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 border-slate-300 hover:border-emerald-600 hover:text-emerald-600 px-8 py-6 text-lg rounded-xl transition-all"
              >
                View Examples
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <Upload className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Upload Your Room</h3>
              <p className="text-slate-600 leading-relaxed">
                Take a photo or upload an existing image of any room in your home
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <Palette className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Choose Your Style</h3>
              <p className="text-slate-600 leading-relaxed">
                Select from modern, minimal, luxury, rustic, and many more design styles
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Instant Results</h3>
              <p className="text-slate-600 leading-relaxed">
                AI generates your redesigned room in seconds with stunning detail
              </p>
            </div>
          </div>

          <div className="mt-20 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl p-12 text-center text-white shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Reimagine Your Space?
            </h2>
            <p className="text-emerald-50 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of homeowners and designers using AI to visualize their dream interiors
            </p>
            <Button
              size="lg"
              className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
              onClick={() => router.push('/editor')}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Get Started Free
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
