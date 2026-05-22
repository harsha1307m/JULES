'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useStore } from '@/store/useStore';
import { Upload, Video, Ruler } from 'lucide-react';

export default function CustomStitchingPage() {
  const { addToCart } = useStore();
  const [measurements, setMeasurements] = useState({ bust: '', waist: '', hips: '', length: '' });

  const handleBook = () => {
    addToCart({
      id: `custom-${Date.now()}`,
      name: 'Bespoke Custom Tailoring',
      price: 2500,
      quantity: 1,
      isCustom: true,
      measurements: {
        bust: Number(measurements.bust),
        waist: Number(measurements.waist),
        hips: Number(measurements.hips),
        length: Number(measurements.length)
      }
    });
    alert('Custom tailoring added to cart! Proceed to checkout to finalize.');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold mb-4">Custom Tailoring Services</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Experience the luxury of perfectly fitted clothing. Submit your measurements, choose a fabric from our gallery, or book a video consultation.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-amber-100 text-amber-700 rounded-lg">
                <Ruler className="w-6 h-6" />
              </div>
              <div>
                <CardTitle>Submit Measurements</CardTitle>
                <CardDescription>Enter your exact measurements for a perfect fit.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Bust (inches)</label>
                  <Input type="number" placeholder="e.g. 34" value={measurements.bust} onChange={e => setMeasurements({...measurements, bust: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Waist (inches)</label>
                  <Input type="number" placeholder="e.g. 28" value={measurements.waist} onChange={e => setMeasurements({...measurements, waist: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Hips (inches)</label>
                  <Input type="number" placeholder="e.g. 38" value={measurements.hips} onChange={e => setMeasurements({...measurements, hips: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Length (inches)</label>
                  <Input type="number" placeholder="e.g. 40" value={measurements.length} onChange={e => setMeasurements({...measurements, length: e.target.value})} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-lg">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <CardTitle>Design Upload</CardTitle>
                <CardDescription>Have a design in mind? Upload a reference image.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="text-slate-500 mb-2">Click to upload or drag and drop</div>
                <div className="text-xs text-slate-400">JPG, PNG or WEBP (max. 5MB)</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Service Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between font-medium">
                <span>Base Tailoring Fee</span>
                <span>₹2,500</span>
              </div>
              <ul className="text-sm text-slate-500 space-y-2 list-disc pl-4">
                <li>Includes basic stitching</li>
                <li>Lining material included</li>
                <li>1 free alteration</li>
              </ul>
              <Button className="w-full" size="lg" onClick={handleBook}>
                Add to Cart
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-700 rounded-lg">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <CardTitle>Expert Help</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">Book a video consultation with our senior designers to discuss your requirements.</p>
              <Button variant="outline" className="w-full">Schedule Call</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
