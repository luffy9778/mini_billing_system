"use client";

import { ReceiptLong } from "@mui/icons-material";

export default function InvoicesPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Invoices</h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage and track your billing transactions.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
        <ReceiptLong
          sx={{
            fontSize: 55,
            color: "#94a3b8",
          }}
        />

        <h2 className="mt-4 text-lg font-semibold text-slate-800">
          Invoices coming soon
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Invoice management will be available here soon.
        </p>
      </section>
    </main>
  );
}
