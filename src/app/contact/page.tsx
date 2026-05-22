import { Card, CardContent } from '@/components/ui/Card';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-serif font-bold mb-8 text-center">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardContent className="p-8 space-y-6">
            <div>
              <h3 className="font-bold mb-2">Visit Our Boutique</h3>
              <p className="text-slate-600">123 Fashion Avenue<br />Mumbai, Maharashtra 400001<br />India</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Contact Info</h3>
              <p className="text-slate-600">Phone: +91 98765 43210<br />Email: hello@luxeboutique.com</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Store Hours</h3>
              <p className="text-slate-600">Monday - Saturday: 10:00 AM - 8:00 PM<br />Sunday: Closed</p>
            </div>
          </CardContent>
        </Card>
        <div className="bg-slate-200 rounded-lg flex items-center justify-center h-full min-h-[300px]">
          <span className="text-slate-500">Map Integration Placeholder</span>
        </div>
      </div>
    </div>
  );
}
