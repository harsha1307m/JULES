import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-900/50 z-10" />
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight">
              Elegance Redefined.
            </h1>
            <p className="text-lg md:text-xl text-slate-300">
              Discover our premium collection of designer sarees, dresses, and our exclusive custom tailoring services.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                <Link href="/shop">Shop Collection</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent">
                <Link href="/custom-stitching">Book Custom Tailoring</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Designer Sarees', link: '/sarees', image: 'bg-rose-100' },
              { title: 'Elegant Dresses', link: '/dresses', image: 'bg-blue-100' },
              { title: 'Pre-stitched', link: '/pre-stitched', image: 'bg-emerald-100' },
              { title: 'Custom Blouses', link: '/blouses', image: 'bg-purple-100' },
            ].map((cat) => (
              <Link href={cat.link} key={cat.title} className="group cursor-pointer">
                <Card className="overflow-hidden border-none shadow-none bg-transparent">
                  <div className={`aspect-[3/4] ${cat.image} rounded-lg mb-4 transition-transform group-hover:scale-105`} />
                  <CardContent className="p-0 text-center">
                    <h3 className="font-semibold text-lg">{cat.title}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services highlight */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center max-w-3xl space-y-6">
          <h2 className="text-3xl font-serif font-bold">Bespoke Custom Stitching</h2>
          <p className="text-slate-600">
            Experience the perfect fit with our premium custom tailoring service. Choose your fabric, submit your measurements online, or book a video consultation with our expert designers.
          </p>
          <Button asChild size="lg">
            <Link href="/custom-stitching">Explore Custom Tailoring</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
