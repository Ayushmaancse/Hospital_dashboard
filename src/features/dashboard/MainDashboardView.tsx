import { Users, PhoneCall, MessageCircle, CalendarCheck, Activity, Stethoscope } from "lucide-react";
import { Card, CardContent, Badge, Button } from "../../components/ui";

const RECENT_BOOKINGS = [
    { id: "APT-1", name: "Ramesh Kumar", source: "WhatsApp Bot", issue: "Severe chest pain and sweating", time: "10:05 AM", status: "Escalated to ER" },
    { id: "APT-2", name: "Sneha Gupta", source: "Phone Call", issue: "Routine prenatal checkup", time: "09:45 AM", status: "Waiting in OPD" },
    { id: "APT-3", name: "Amit Singh", source: "Walk-in", issue: "Fever and weakness for 3 days", time: "09:30 AM", status: "Consultation Done" },
    { id: "APT-4", name: "Priya Desai", source: "WhatsApp Bot", issue: "Follow-up for Thyroid reports", time: "09:15 AM", status: "Waiting in OPD" },
    { id: "APT-5", name: "Vinod Yadav", source: "Web Portal", issue: "Knee joint pain", time: "08:50 AM", status: "Consultation Done" },
];

export function MainDashboardView() {
    return (
        <div className="w-full space-y-6 text-left">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Command Center Overview</h2>
                    <p className="text-slate-500 text-sm mt-1">Live snapshot of all incoming patient traffic and hospital ops.</p>
                </div>
                <Button>Export Daily Report</Button>
            </div>

            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-l-4 border-l-blue-600 shadow-sm">
                    <CardContent className="p-5">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-sm font-medium text-slate-500">Total Bookings Today</p>
                            <CalendarCheck className="w-4 h-4 text-slate-400" />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-800">142</h3>
                        <p className="text-xs text-emerald-600 font-medium mt-1">+12% vs Yesterday</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-emerald-500 shadow-sm">
                    <CardContent className="p-5">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-sm font-medium text-slate-500">Via WhatsApp Bot</p>
                            <MessageCircle className="w-4 h-4 text-emerald-500" />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-800">86</h3>
                        <p className="text-xs text-slate-500 mt-1">60% of total volume</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-amber-500 shadow-sm">
                    <CardContent className="p-5">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-sm font-medium text-slate-500">Via Phone Call</p>
                            <PhoneCall className="w-4 h-4 text-amber-500" />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-800">34</h3>
                        <p className="text-xs text-slate-500 mt-1">24% of total volume</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500 shadow-sm">
                    <CardContent className="p-5">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-sm font-medium text-slate-500">Walk-ins</p>
                            <Users className="w-4 h-4 text-purple-500" />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-800">22</h3>
                        <p className="text-xs text-slate-500 mt-1">16% of total volume</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Table spanning 2 columns */}
                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                    <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800">Real-Time Booking Log</h3>
                        <span className="flex items-center text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                            <Activity className="w-3 h-3 mr-1 animate-pulse" /> Live
                        </span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium">
                                <tr>
                                    <th className="px-6 py-3">Patient</th>
                                    <th className="px-6 py-3">Booking Source</th>
                                    <th className="px-6 py-3">Reported Issue (AI Extracted)</th>
                                    <th className="px-6 py-3 border-l text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {RECENT_BOOKINGS.map(apt => (
                                    <tr key={apt.id} className="hover:bg-slate-50/80">
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-800">{apt.name}</p>
                                            <p className="text-xs text-slate-400">{apt.time}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            {apt.source === "WhatsApp Bot" && <Badge variant="success" className="bg-emerald-100 text-emerald-800 border-emerald-200"><MessageCircle className="w-3 h-3 mr-1" /> WhatsApp</Badge>}
                                            {apt.source === "Phone Call" && <Badge variant="warning" className="bg-amber-100 text-amber-800 border-amber-200"><PhoneCall className="w-3 h-3 mr-1" /> Phone</Badge>}
                                            {apt.source === "Walk-in" && <Badge variant="secondary" className="bg-purple-100 text-purple-800 border-purple-200"><Users className="w-3 h-3 mr-1" /> Walk-in</Badge>}
                                            {apt.source === "Web Portal" && <Badge variant="outline" className="text-slate-600">Web Portal</Badge>}
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">
                                            <span className="flex items-center font-medium">
                                                {apt.issue.includes("chest") ? <Activity className="w-4 h-4 mr-2 text-red-500" /> : <Stethoscope className="w-4 h-4 mr-2 text-blue-400" />}
                                                {apt.issue}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 border-l text-center">
                                            <span className={`text-xs font-bold ${apt.status.includes('Escalated') ? 'text-red-600' : apt.status.includes('Done') ? 'text-slate-400' : 'text-blue-600'}`}>
                                                {apt.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Info Column */}
                <div className="space-y-6">
                    <Card className="bg-slate-900 text-white shadow-md border-none">
                        <CardContent className="p-6">
                            <h3 className="font-bold mb-2 flex items-center">
                                <Activity className="w-5 h-5 mr-2 text-emerald-400" /> System Health
                            </h3>
                            <p className="text-sm text-slate-400 mb-4">All AI agents and WhatsApp gateways are operational.</p>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-400">WhatsApp Gateway</span>
                                    <span className="text-emerald-400 font-medium">99.9% Uptime</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Voice AI Inference</span>
                                    <span className="text-emerald-400 font-medium">120ms Latency</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Database Sync</span>
                                    <span className="text-emerald-400 font-medium">Live</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border border-slate-200 shadow-sm">
                        <CardContent className="p-6">
                            <h3 className="font-bold text-slate-800 mb-2">Hospital Occupancy</h3>
                            <div className="w-full bg-slate-100 rounded-full h-2.5 mb-2">
                                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '82%' }}></div>
                            </div>
                            <div className="flex justify-between text-xs text-slate-500 font-medium">
                                <span>120 Beds Total</span>
                                <span className="text-blue-700">82% Full</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
