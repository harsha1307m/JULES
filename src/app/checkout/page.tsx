'use client';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-3xl font-serif font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <Input placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Street Address</label>
                <Input placeholder="123 Main St" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">City</label>
                  <Input placeholder="Mumbai" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">State</label>
                  <Input placeholder="Maharashtra" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">PIN Code</label>
                  <Input placeholder="400001" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input placeholder="+91 98765 43210" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <label className="flex items-center space-x-3 p-4 border rounded-md cursor-pointer hover:bg-slate-50">
                  <input type="radio" name="payment" value="razorpay" className="h-4 w-4 text-slate-900" defaultChecked />
                  <span className="font-medium">Pay Online (Razorpay)</span>
                  <span className="ml-auto text-sm text-slate-500">Cards, UPI, NetBanking</span>
                </label>
                <label className="flex items-center space-x-3 p-4 border rounded-md cursor-pointer hover:bg-slate-50">
                  <input type="radio" name="payment" value="cod" className="h-4 w-4 text-slate-900" />
                  <span className="font-medium">Cash on Delivery (COD)</span>
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-bold border-b pb-4">Order Summary</h3>
              {/* Dummy items for now */}
              <div className="space-y-3 py-2 border-b">
                <div className="flex justify-between text-sm">
                  <span>Designer Saree x 1</span>
                  <span>₹5,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Custom Stitching x 1</span>
                  <span>₹2,500</span>
                </div>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2">
                <span>Total</span>
                <span>₹7,500</span>
              </div>
              <Button className="w-full mt-6" size="lg">
                Place Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
