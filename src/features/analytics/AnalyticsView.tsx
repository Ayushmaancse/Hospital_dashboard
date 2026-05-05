import { useState } from "react";
import {
    TrendingUp, Users, CalendarX2, IndianRupee, Activity, Stethoscope,
    ArrowUpRight, ArrowDownRight, Star
} from "lucide-react";
import { Card, CardContent } from "../../components/ui";
import {
    BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ── Mock Data ──────────────────────────────────────────────
const revenueMonthly = [
    { month: "Oct", revenue: 18.2, expenses: 12.1, profit: 6.1 },
    { month: "Nov", revenue: 21.5, expenses: 13.4, profit: 8.1 },
    { month: "Dec", revenue: 19.8, expenses: 14.2, profit: 5.6 },
    { month: "Jan", revenue: 24.3, expenses: 14.8, profit: 9.5 },
    { month: "Feb", revenue: 26.1, expenses: 15.2, profit: 10.9 },
    { month: "Mar", revenue: 28.7, expenses: 15.9, profit: 12.8 },
];

const departmentRevenue = [
    { dept: "OPD", revenue: 42 },
    { dept: "IPD", revenue: 31 },
    { dept: "ICU", revenue: 18 },
    { dept: "Lab", revenue: 22 },
    { dept: "Pharma", revenue: 35 },
    { dept: "Radiology", revenue: 15 },
];

const roiChannels = [
    { name: "Google Ads", spent: 1.2, returned: 4.8, roi: 300 },
    { name: "WhatsApp", spent: 0.3, returned: 2.1, roi: 600 },
    { name: "Referrals", spent: 0.5, returned: 3.2, roi: 540 },
    { name: "Walk-ins", spent: 0, returned: 1.8, roi: 0 },
    { name: "Social Media", spent: 0.8, returned: 2.4, roi: 200 },
];

const dailyPatients = [
    { day: "Mon", opd: 82, ipd: 14, emergency: 6 },
    { day: "Tue", opd: 95, ipd: 18, emergency: 4 },
    { day: "Wed", opd: 78, ipd: 12, emergency: 8 },
    { day: "Thu", opd: 110, ipd: 20, emergency: 5 },
    { day: "Fri", opd: 104, ipd: 16, emergency: 7 },
    { day: "Sat", opd: 68, ipd: 10, emergency: 3 },
    { day: "Sun", opd: 45, ipd: 8, emergency: 9 },
];

const doctorPerformance = [
    { name: "Dr. Mehta", patients: 142, satisfaction: 4.9, noShow: 5, revenue: 8.2 },
    { name: "Dr. Sharma", patients: 118, satisfaction: 4.3, noShow: 18, revenue: 6.1 },
    { name: "Dr. Gupta", patients: 156, satisfaction: 4.7, noShow: 8, revenue: 9.4 },
    { name: "Dr. Patel", patients: 98, satisfaction: 4.6, noShow: 12, revenue: 5.8 },
    { name: "Dr. Singh", patients: 130, satisfaction: 4.8, noShow: 6, revenue: 7.5 },
    { name: "Dr. Reddy", patients: 110, satisfaction: 4.5, noShow: 10, revenue: 6.9 },
];

const payerMix = [
    { name: "Self-Pay", value: 35, color: "#6366f1" },
    { name: "Insurance", value: 40, color: "#10b981" },
    { name: "Govt. Scheme", value: 15, color: "#f59e0b" },
    { name: "Corporate", value: 10, color: "#3b82f6" },
];

const staffEfficiency = [
    { month: "Oct", nurses: 78, doctors: 85, support: 72 },
    { month: "Nov", nurses: 82, doctors: 88, support: 75 },
    { month: "Dec", nurses: 80, doctors: 84, support: 78 },
    { month: "Jan", nurses: 85, doctors: 90, support: 80 },
    { month: "Feb", nurses: 88, doctors: 92, support: 82 },
    { month: "Mar", nurses: 91, doctors: 94, support: 85 },
];

// ── Stat Card ──────────────────────────────────────────────
function StatCard({ icon, label, value, change, positive }: {
    icon: React.ReactNode; label: string; value: string; change: string; positive: boolean;
}) {
    return (
        <Card className="relative overflow-hidden">
            <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-wide flex items-center gap-1.5">
                        {icon} {label}
                    </span>
                    <span className={`text-xs font-bold flex items-center gap-0.5 px-2 py-0.5 rounded-full ${positive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
                        {positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {change}
                    </span>
                </div>
                <p className="text-2xl font-bold text-slate-800">{value}</p>
            </CardContent>
        </Card>
    );
}

// ── Main View ──────────────────────────────────────────────
type Tab = "revenue" | "staff";

export function AnalyticsView({ initialTab = "revenue" }: { initialTab?: Tab }) {
    const [tab, setTab] = useState<Tab>(initialTab);

    return (
        <div className="w-full space-y-6 text-left">
            {/* Header + Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Analytics & Performance</h2>
                    <p className="text-slate-500 text-sm">Revenue tracking, ROI metrics & staff performance.</p>
                </div>
                <div className="flex bg-slate-100 rounded-lg p-1">
                    <button
                        onClick={() => setTab("revenue")}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${tab === "revenue" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                        Revenue & ROI
                    </button>
                    <button
                        onClick={() => setTab("staff")}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${tab === "staff" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                        Staff Stats
                    </button>
                </div>
            </div>

            {tab === "revenue" ? <RevenueTab /> : <StaffTab />}
        </div>
    );
}

// ═══════════════════════════════════════════════════════════
// Revenue & ROI Tab
// ═══════════════════════════════════════════════════════════
function RevenueTab() {
    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={<IndianRupee className="w-4 h-4" />} label="Monthly Revenue" value="₹28.7L" change="+10.0%" positive />
                <StatCard icon={<TrendingUp className="w-4 h-4" />} label="Net Profit" value="₹12.8L" change="+17.4%" positive />
                <StatCard icon={<Users className="w-4 h-4" />} label="Total Patients" value="1,248" change="+8.2%" positive />
                <StatCard icon={<CalendarX2 className="w-4 h-4" />} label="No-Show Rate" value="9.8%" change="-2.1%" positive />
            </div>

            {/* Revenue Trend + Department Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Trend (Area) */}
                <Card className="lg:col-span-2">
                    <CardContent className="p-5">
                        <h3 className="text-sm font-bold text-slate-700 mb-4">Revenue vs Expenses (₹ Lakhs)</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={revenueMonthly}>
                                <defs>
                                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }}
                                    formatter={(v: number) => [`₹${v}L`]}
                                />
                                <Legend wrapperStyle={{ fontSize: "12px" }} />
                                <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#revGrad)" strokeWidth={2} name="Revenue" />
                                <Area type="monotone" dataKey="expenses" stroke="#f43f5e" fill="url(#expGrad)" strokeWidth={2} name="Expenses" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Department Revenue (Bar) */}
                <Card>
                    <CardContent className="p-5">
                        <h3 className="text-sm font-bold text-slate-700 mb-4">Dept Revenue (₹ Lakhs)</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={departmentRevenue} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis type="number" tick={{ fontSize: 11 }} stroke="#94a3b8" />
                                <YAxis dataKey="dept" type="category" tick={{ fontSize: 11 }} stroke="#94a3b8" width={60} />
                                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }} formatter={(v: number) => [`₹${v}L`]} />
                                <Bar dataKey="revenue" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={18} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* ROI Table + Payer Mix Pie */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* ROI by Channel */}
                <Card className="lg:col-span-2">
                    <CardContent className="p-5">
                        <h3 className="text-sm font-bold text-slate-700 mb-4">ROI by Acquisition Channel</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-left border-b border-slate-100">
                                        <th className="pb-2 font-semibold text-slate-500">Channel</th>
                                        <th className="pb-2 font-semibold text-slate-500">Spent (₹L)</th>
                                        <th className="pb-2 font-semibold text-slate-500">Returned (₹L)</th>
                                        <th className="pb-2 font-semibold text-slate-500">ROI</th>
                                        <th className="pb-2 font-semibold text-slate-500">Bar</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {roiChannels.map((ch) => (
                                        <tr key={ch.name} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                            <td className="py-2.5 font-medium text-slate-700">{ch.name}</td>
                                            <td className="py-2.5 text-slate-600">₹{ch.spent}L</td>
                                            <td className="py-2.5 text-emerald-600 font-semibold">₹{ch.returned}L</td>
                                            <td className="py-2.5">
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${ch.roi >= 500 ? "bg-emerald-50 text-emerald-700" : ch.roi >= 200 ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-500"}`}>
                                                    {ch.roi}%
                                                </span>
                                            </td>
                                            <td className="py-2.5 w-32">
                                                <div className="w-full bg-slate-100 rounded-full h-2">
                                                    <div
                                                        className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 transition-all"
                                                        style={{ width: `${Math.min(ch.roi / 6, 100)}%` }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Payer Mix (Pie) */}
                <Card>
                    <CardContent className="p-5">
                        <h3 className="text-sm font-bold text-slate-700 mb-4">Payer Mix</h3>
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={payerMix}
                                    cx="50%" cy="50%"
                                    innerRadius={55} outerRadius={80}
                                    dataKey="value"
                                    paddingAngle={4}
                                    strokeWidth={0}
                                >
                                    {payerMix.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }} formatter={(v: number) => [`${v}%`]} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 justify-center">
                            {payerMix.map((p) => (
                                <span key={p.name} className="flex items-center text-xs text-slate-600">
                                    <span className="w-2.5 h-2.5 rounded-full mr-1.5 inline-block" style={{ backgroundColor: p.color }} />
                                    {p.name}
                                </span>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Daily Patient Flow (Stacked Bar) */}
            <Card>
                <CardContent className="p-5">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">Daily Patient Flow (This Week)</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={dailyPatients}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                            <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                            <Legend wrapperStyle={{ fontSize: "12px" }} />
                            <Bar dataKey="opd" stackId="a" fill="#6366f1" name="OPD" radius={[0, 0, 0, 0]} />
                            <Bar dataKey="ipd" stackId="a" fill="#3b82f6" name="IPD" />
                            <Bar dataKey="emergency" stackId="a" fill="#f43f5e" name="Emergency" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}

// ═══════════════════════════════════════════════════════════
// Staff Stats Tab
// ═══════════════════════════════════════════════════════════
function StaffTab() {
    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={<Stethoscope className="w-4 h-4" />} label="Active Doctors" value="24" change="+2" positive />
                <StatCard icon={<Users className="w-4 h-4" />} label="Avg Satisfaction" value="4.6 / 5" change="+0.2" positive />
                <StatCard icon={<Activity className="w-4 h-4" />} label="Patients / Doctor" value="126" change="+5.8%" positive />
                <StatCard icon={<CalendarX2 className="w-4 h-4" />} label="Avg No-Show" value="9.8%" change="-2.1%" positive />
            </div>

            {/* Doctor Performance Bar Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardContent className="p-5">
                        <h3 className="text-sm font-bold text-slate-700 mb-4">Patients Seen (This Month)</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={doctorPerformance}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                                <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
                                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                                <Bar dataKey="patients" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={28} name="Patients" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Satisfaction vs No-Show (Grouped Bar) */}
                <Card>
                    <CardContent className="p-5">
                        <h3 className="text-sm font-bold text-slate-700 mb-4">Satisfaction vs No-Show %</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={doctorPerformance}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                                <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
                                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                                <Legend wrapperStyle={{ fontSize: "12px" }} />
                                <Bar dataKey="satisfaction" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16} name="Rating" />
                                <Bar dataKey="noShow" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={16} name="No-Show %" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Staff Efficiency Trend (Line) */}
            <Card>
                <CardContent className="p-5">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">Staff Efficiency Trend (%)</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={staffEfficiency}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" domain={[60, 100]} />
                            <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }} formatter={(v: number) => [`${v}%`]} />
                            <Legend wrapperStyle={{ fontSize: "12px" }} />
                            <Line type="monotone" dataKey="doctors" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} name="Doctors" />
                            <Line type="monotone" dataKey="nurses" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} name="Nurses" />
                            <Line type="monotone" dataKey="support" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} name="Support" />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* Doctor Leaderboard Table */}
            <Card>
                <CardContent className="p-5">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">Doctor Leaderboard</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-left border-b border-slate-200">
                                    <th className="pb-2 font-semibold text-slate-500">#</th>
                                    <th className="pb-2 font-semibold text-slate-500">Doctor</th>
                                    <th className="pb-2 font-semibold text-slate-500">Patients</th>
                                    <th className="pb-2 font-semibold text-slate-500">Rating</th>
                                    <th className="pb-2 font-semibold text-slate-500">No-Show</th>
                                    <th className="pb-2 font-semibold text-slate-500">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...doctorPerformance]
                                    .sort((a, b) => b.revenue - a.revenue)
                                    .map((doc, i) => (
                                        <tr key={doc.name} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                            <td className="py-2.5">
                                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-amber-100 text-amber-700" : i === 1 ? "bg-slate-200 text-slate-600" : i === 2 ? "bg-orange-100 text-orange-700" : "bg-slate-50 text-slate-400"}`}>
                                                    {i + 1}
                                                </span>
                                            </td>
                                            <td className="py-2.5 font-medium text-slate-700">{doc.name}</td>
                                            <td className="py-2.5 text-slate-600">{doc.patients}</td>
                                            <td className="py-2.5">
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${doc.satisfaction >= 4.7 ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"}`}>
                                                    <Star className="w-3 h-3 inline text-amber-400 mr-0.5" /> {doc.satisfaction}
                                                </span>
                                            </td>
                                            <td className="py-2.5">
                                                <span className={`text-xs font-bold ${doc.noShow > 12 ? "text-red-500" : "text-slate-500"}`}>
                                                    {doc.noShow}%
                                                </span>
                                            </td>
                                            <td className="py-2.5 font-semibold text-indigo-600">₹{doc.revenue}L</td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
