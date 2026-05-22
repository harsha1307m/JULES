import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Analytics Overview</h1>

      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-slate-500 mb-1">Total Revenue</div>
            <div className="text-2xl font-bold">₹1,24,500</div>
            <div className="text-xs text-green-500 mt-1">+12% from last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-slate-500 mb-1">Orders</div>
            <div className="text-2xl font-bold">45</div>
            <div className="text-xs text-green-500 mt-1">+5% from last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-slate-500 mb-1">Custom Requests</div>
            <div className="text-2xl font-bold">18</div>
            <div className="text-xs text-green-500 mt-1">+22% from last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-slate-500 mb-1">New Customers</div>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sales Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center bg-slate-50 text-slate-400 m-6 rounded-md border">
            Chart Placeholder
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Categories</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center bg-slate-50 text-slate-400 m-6 rounded-md border">
            Chart Placeholder
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
