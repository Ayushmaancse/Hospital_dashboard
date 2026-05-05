import { ClipboardCheck, QrCode, Smartphone, AlertTriangle } from "lucide-react";
import { Badge } from "../../components/ui";

const MOCK_LOGS = [
    { id: "LOG-921", time: "10:14 AM", nurse: "Priya Sharma", role: "Ward Nurse", action: "Administered Injection (Ceftriaxone 1g)", patient: "GW-101 (Ramesh Tiwari)", via: "WhatsApp QR Scan", status: "Verified Digital Sign" },
    { id: "LOG-920", time: "09:30 AM", nurse: "Anita Desai", role: "ICU Specialist", action: "IV Fluid Check", patient: "ICU-2 (Sneha Gupta)", via: "WhatsApp Voice Note", status: "Verified Digital Sign" },
    { id: "LOG-919", time: "08:45 AM", nurse: "Rahul Verma", role: "Attendant", action: "Vitals Checked (BP 120/80, SpO2 98%)", patient: "GW-104 (Vikas Yadav)", via: "WhatsApp Text", status: "Verified Digital Sign" },
    { id: "LOG-918", time: "08:15 AM", nurse: "System Bot", role: "Auto Alert", action: "Missed Medication Alert (Insulin)", patient: "GW-102", via: "Automated Rule", status: "Escalated to Duty Doc" },
];

export function NursesLogView() {
    return (
        <div className="w-full space-y-6 text-left">
            <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-xl text-white shadow-md flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold flex items-center mb-2">
                        <Smartphone className="w-6 h-6 mr-2 text-blue-300" />
                        Digital eMAR & Staff Activity Log
                    </h2>
                    <p className="text-blue-100 text-sm max-w-2xl">
                        Zero paper registers. Nurses scan a QR code on the patient's bed using WhatsApp. The AI automatically logs their phone number as an irreversible digital signature, recording the exact time and medication administered.
                    </p>
                </div>
                <div className="hidden md:flex flex-col items-center bg-white/10 p-4 rounded-lg border border-white/20">
                    <QrCode className="w-10 h-10 mb-2 opacity-80" />
                    <span className="text-xs font-bold uppercase tracking-wide">Bed QR System Active</span>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-slate-800 flex items-center">
                        <ClipboardCheck className="w-5 h-5 mr-2 text-indigo-600" />
                        Live Medication & Action Audit Trail
                    </h3>
                    <input
                        type="text"
                        placeholder="Search by Patient ID or Nurse..."
                        className="text-sm bg-white border border-slate-200 rounded-full px-4 py-1.5 outline-none w-64 focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-white text-slate-500 font-medium border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4">Timestamp</th>
                                <th className="px-6 py-4">Staff Member</th>
                                <th className="px-6 py-4">Action Recorded</th>
                                <th className="px-6 py-4">Patient / Bed</th>
                                <th className="px-6 py-4">Input Method</th>
                                <th className="px-6 py-4">Verification</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            {MOCK_LOGS.map(log => (
                                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-700">{log.time}</td>
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-indigo-700">{log.nurse}</p>
                                        <p className="text-xs text-slate-500">{log.role}</p>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-800">{log.action}</td>
                                    <td className="px-6 py-4 text-slate-600">{log.patient}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant="outline" className="text-xs border-indigo-200 bg-indigo-50 text-indigo-700">
                                            {log.via}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4">
                                        {log.status.includes('Verified') ? (
                                            <span className="flex items-center text-xs font-bold text-emerald-600">
                                                <ClipboardCheck className="w-4 h-4 mr-1" /> {log.status}
                                            </span>
                                        ) : (
                                            <span className="flex items-center text-xs font-bold text-red-600">
                                                <AlertTriangle className="w-4 h-4 mr-1" /> {log.status}
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
