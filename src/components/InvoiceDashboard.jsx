import { useState } from "react";
import { Plus, Calendar, ArrowLeft, Bell, Pencil } from "lucide-react";
import {
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function InvoiceDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("3Months");

  const data = [
    { month: "Jan", income: 3000, momGrowth: 20 },
    { month: "Feb", income: 4500, momGrowth: 40 },
    { month: "Mar", income: 6500, momGrowth: 60 },
    { month: "Apr", income: 2800, momGrowth: -30 },
    { month: "May", income: 5000, momGrowth: 80 },
    { month: "Jun", income: 2000, momGrowth: -100 },
  ];

  const invoices = [
    { name: "Client Name", status: "Unpaid" },
    { name: "Income Trend", status: "Disputed" },
    { name: "Income Trend", status: "Paid" },
    { name: "Income Trend", status: "Partially Paid" },
    { name: "Income Trend", status: "Paid" },
    { name: "Income Trend", status: "Overdue" },
    { name: "Income Trend", status: "Awaited" },
    { name: "Income Trend", status: "Draft" },
    { name: "Income Trend", status: "Paid" },
  ];

  // Status UI mapping
  const getStatusUI = (status) => {
    switch (status) {
      case "Unpaid":
        return (
          <button className="flex items-center gap-1 bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
            Update Status ▼
          </button>
        );
      case "Overdue":
        return (
          <div className="flex items-center gap-2">
            <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
              Overdue
            </span>
            <Bell className="w-4 h-4 text-gray-400" />
          </div>
        );
      case "Awaited":
        return (
          <div className="flex items-center gap-2">
            <span className="bg-yellow-100 text-yellow-600 text-xs px-3 py-1 rounded-full">
              Awaited
            </span>
            <Bell className="w-4 h-4 text-gray-400" />
          </div>
        );
      case "Draft":
        return (
          <div className="flex items-center gap-2">
            <span className="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full">
              Draft
            </span>
            <Pencil className="w-4 h-4 text-gray-400" />
          </div>
        );
      case "Paid":
        return (
          <span className="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full">
            Paid
          </span>
        );
      case "Partially Paid":
        return (
          <span className="bg-yellow-100 text-yellow-600 text-xs px-3 py-1 rounded-full">
            Partially Paid
          </span>
        );
      case "Disputed":
        return (
          <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
            Disputed
          </span>
        );
      default:
        return (
          <span className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 space-y-6 bg-white min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 border-b">
        <button className="flex items-center space-x-1 text-gray-700 hover:text-black">
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back</span>
        </button>
        <span className="text-sm font-semibold text-gray-800">Dashboard</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="User Avatar"
          className="w-9 h-9 rounded-full object-cover"
        />
      </header>

      {/* Create Invoice */}
      <div className="bg-gray-100 rounded-2xl p-6 flex flex-col items-center text-center">
        <div className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-purple-500 text-purple-500">
          <Plus />
        </div>
        <h2 className="text-lg font-semibold text-purple-600 mt-3">
          Create New Invoice
        </h2>
        <p className="text-sm text-gray-500">
          Start by creating and sending new invoice
        </p>
      </div>

      <p className="text-center text-xs text-purple-600">
        Or Upload an existing Invoice and set payment reminder
      </p>

      {/* Time Period */}
      <div className="bg-gray-100 rounded-2xl p-4">
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium">Time Period</p>
          <Calendar className="w-4 h-4 text-gray-500" />
        </div>
        <div className="flex gap-2 mt-2 flex-wrap">
          {["1Month", "3Months", "1Year", "Custom"].map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPeriod(p)}
              className={`rounded-full text-xs px-3 py-1 ${
                selectedPeriod === p
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Earnings */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Total Earnings</p>
          <h3 className="text-lg font-bold">$1,25,000</h3>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Payment Awaited</p>
          <h3 className="text-lg font-bold text-purple-600">$25,000</h3>
        </div>
        <div className="rounded-lg border p-4 col-span-2">
          <p className="text-sm text-gray-500">Payment Overdue</p>
          <h3 className="text-lg font-bold text-red-600">$25,000</h3>
        </div>
      </div>

      {/* Income Trend */}
      <div className="rounded-lg border">
        <div className="p-4">
          <h3 className="text-sm font-semibold">Income Trend</h3>
          <p className="text-xs text-gray-500">
            Your monthly income and growth for the last 6 months.
          </p>
        </div>
        <div className="p-4">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend
                verticalAlign="bottom"
                align="center"
                wrapperStyle={{ fontSize: "12px", marginTop: "10px" }}
              />
              <Bar dataKey="income" fill="#a855f7" name="income" />
              <Line
                type="monotone"
                dataKey="momGrowth"
                stroke="#9333ea"
                yAxisId={1}
                name="momGrowth"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Invoices List */}
      <div className="flex-grow">
        <h2 className="text-sm font-semibold mb-2">Your Invoices</h2>
        <div className="space-y-2">
          {invoices.map((inv, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center p-3 border rounded-lg"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">{inv.name}</p>
                <p className="text-xs text-gray-500">
                  ₹1,25,000, Due: 2024-06-15
                </p>
              </div>
              {getStatusUI(inv.status)}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-6 pt-4 border-t text-center">
        <h1 className="text-sm font-semibold text-gray-800">
          Spar<span className="text-purple-600">k</span>onomy
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          sparking the creator economy
        </p>
      </footer>
    </div>
  );
}
