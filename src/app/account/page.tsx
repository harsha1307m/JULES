import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8">My Account</h1>
      <div className="grid md:grid-cols-4 gap-8">
        <div className="space-y-2">
          <div className="p-4 bg-slate-100 rounded-md font-medium cursor-pointer">Profile</div>
          <div className="p-4 hover:bg-slate-50 rounded-md cursor-pointer">Orders</div>
          <div className="p-4 hover:bg-slate-50 rounded-md cursor-pointer">Saved Measurements</div>
          <div className="p-4 hover:bg-slate-50 rounded-md cursor-pointer text-red-600">Logout</div>
        </div>
        <div className="md:col-span-3 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-slate-500">Name</div>
                  <div className="font-medium">John Doe</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Email</div>
                  <div className="font-medium">john@example.com</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-slate-500 py-8">
                No orders yet.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
