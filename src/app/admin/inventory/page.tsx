import { Card, CardContent } from '@/components/ui/Card';

export default function AdminInventoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Inventory Management</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-slate-500 mb-1">Total Items</div>
            <div className="text-3xl font-bold">1,248</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-slate-500 mb-1">Low Stock Items</div>
            <div className="text-3xl font-bold text-amber-500">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-slate-500 mb-1">Out of Stock</div>
            <div className="text-3xl font-bold text-red-500">3</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6 text-center text-slate-500">
          Inventory table placeholder. Integration with stock management system goes here.
        </CardContent>
      </Card>
    </div>
  );
}
