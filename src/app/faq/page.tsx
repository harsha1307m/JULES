import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-3xl">
      <h1 className="text-4xl font-serif font-bold mb-12 text-center">Frequently Asked Questions</h1>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">How does custom tailoring work?</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-600">
            You can provide your measurements online or book a video consultation with our experts. Once we have your measurements and design requirements, our tailors will craft your garment.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">What is your return policy?</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-600">
            For ready-made items, we accept returns within 7 days of delivery, provided the tags are intact. Custom-tailored items are non-returnable unless there is a fitting issue, which we will alter free of charge.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Do you ship internationally?</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-600">
            Currently, we only ship within India. We plan to expand our shipping services internationally soon.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
