import Link from 'next/link';
import {ArrowLeft, Download, ExternalLink} from 'lucide-react';

import {Logo} from '@/components/logo';
import {Button} from '@/components/ui/button';
import {Header} from '@/components/header';

export default function BrandAssetsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-32 pb-16 container mx-auto px-4 max-w-4xl">
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <Link href="/" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors self-start mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Brand Assets</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Download high-quality assets for FlickPick to use in your social media posts, presentations, or documentation.
          </p>
        </div>

        <div className="grid gap-8">
          <section className="bg-card rounded-2xl border p-8 md:p-12 flex flex-col items-center justify-center space-y-10 shadow-sm">
            <div className="space-y-2 text-center">
              <h2 className="text-2xl font-bold">Main Logo</h2>
              <p className="text-muted-foreground">The primary logo for horizontal layouts.</p>
            </div>
            
            <div className="p-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center scale-150">
              <Logo />
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Download className="mr-2 h-5 w-5" /> Download SVG
              </Button>
              <Button size="lg" variant="outline">
                <ExternalLink className="mr-2 h-5 w-5" /> Copy SVG Source
              </Button>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="bg-card rounded-2xl border p-8 flex flex-col items-center space-y-6">
              <h3 className="font-semibold text-lg">Icon Only</h3>
              <div className="p-8 bg-white/5 rounded-xl border border-white/10">
                <Logo iconOnly className="scale-125" />
              </div>
              <Button variant="secondary" className="w-full">
                Download Icon
              </Button>
            </section>

            <section className="bg-card rounded-2xl border p-8 flex flex-col items-center space-y-6">
              <h3 className="font-semibold text-lg">Light Background</h3>
              <div className="p-8 bg-white rounded-xl border flex items-center justify-center">
                <div className="invert grayscale brightness-0">
                   <Logo />
                </div>
              </div>
              <Button variant="secondary" className="w-full">
                Download Dark Version
              </Button>
            </section>
          </div>
        </div>

        <footer className="mt-20 text-center text-sm text-muted-foreground">
          <p>Usage Guidelines: Please do not stretch, recolor, or modify the logo proportions.</p>
        </footer>
      </main>
    </div>
  );
}
