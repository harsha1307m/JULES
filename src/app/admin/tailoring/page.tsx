import { Card, CardContent } from '@/components/ui/Card';

export default function AdminTailoringPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Custom Tailoring Requests</h1>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4">Request ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Measurements</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white border-b hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium">#TAIL-001</td>
                  <td className="px-6 py-4">Priya Patel</td>
                  <td className="px-6 py-4">Custom Blouse</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Measurements Received</span>
                  </td>
                  <td className="px-6 py-4 text-green-600">Provided</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline">Review</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
