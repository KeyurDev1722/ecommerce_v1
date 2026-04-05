import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';

export default function AdminReports() {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Reports</h1>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-surface rounded-xl p-6">
            <h2 className="font-semibold mb-4">Sales Report</h2>
            <p className="text-sm opacity-60">Daily/weekly/monthly sales data with GST breakdown</p>
          </div>
          <div className="bg-surface rounded-xl p-6">
            <h2 className="font-semibold mb-4">GST Report</h2>
            <p className="text-sm opacity-60">CGST + SGST / IGST breakdown for accounting</p>
          </div>
        </div>
      </main>
    </div>
  );
}
