"use client";

import { useRouter } from "next/navigation";

import { Button, Card, CardContent } from "@mui/material";

import {
  ReceiptLong,
  People,
  AccountBalanceWallet,
  PendingActions,
  Logout,
} from "@mui/icons-material";

const dashboardCards = [
  {
    title: "Total Invoices",
    value: "0",
    icon: <ReceiptLong />,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Total Customers",
    value: "0",
    icon: <People />,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Paid Amount",
    value: "₹0.00",
    icon: <AccountBalanceWallet />,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Unpaid Amount",
    value: "₹0.00",
    icon: <PendingActions />,
    color: "bg-orange-100 text-orange-600",
  },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Kabani Billing</h1>
          <p className="text-sm text-slate-500">Billing Management System</p>
        </div>

        <Button
          variant="outlined"
          color="inherit"
          startIcon={<Logout />}
          onClick={() => router.push("/login")}
        >
          Logout
        </Button>
      </header>

      {/* Dashboard content */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>

          <p className="mt-1 text-sm text-slate-500">
            Overview of your billing activities.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardCards.map((item) => (
            <Card
              key={item.title}
              elevation={0}
              sx={{
                border: "1px solid #e2e8f0",
                borderRadius: 3,
              }}
            >
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{item.title}</p>

                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                      {item.value}
                    </h3>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                  >
                    {item.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent invoices placeholder */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Recent Invoices
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Your latest billing transactions will appear here.
              </p>
            </div>

            <Button
              variant="contained"
              onClick={() => router.push("/invoices")}
            >
              View Invoices
            </Button>
          </div>

          <div className="py-12 text-center">
            <ReceiptLong
              sx={{
                fontSize: 45,
                color: "#94a3b8",
              }}
            />

            <p className="mt-3 font-medium text-slate-700">No invoices yet</p>

            <p className="mt-1 text-sm text-slate-400">
              Your invoices will appear here once created.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
