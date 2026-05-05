import { Mic, AlertTriangle, ShieldAlert } from "lucide-react";
import { Badge } from "../../components/ui";

const SOS_MOCK = [
    { id: "SOS-91", time: "2 mins ago", patient: "Unknown (Bhojpuri Voice)", intent: "Chest Pain / Heart Attack", location: "Assi Ghat, Varanasi", status: "Ambulance Dispatched" },
    { id: "SOS-90", time: "15 mins ago", patient: "Suresh Yadav", intent: "Severe Asthma", location: "Lanka", status: "Resolved" },
];

export function VoiceAIView() {
    return (
        <div className="w-full space-y-6 text-left">
            <div className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl text-white shadow-md flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold flex items-center mb-2">
                        <Mic className="w-6 h-6 mr-2 text-emerald-400" />
                        Bharat Voice AI Engine
                    </h2>
                    <p className="text-slate-300 text-sm max-w-xl">
                        Real-time inference pipeline analyzing incoming WhatsApp voice notes in Hindi, Bhojpuri, Maithili, and rural dialects. Triggers automated emergency workflows based on semantic distress detection.
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-emerald-400 font-mono text-xl animate-pulse">● Listening Live</p>
                    <p className="text-slate-400 text-xs mt-1">Processing 450 msg/min</p>
                </div>
            </div>

            <div className="bg-white border border-red-200 rounded-xl shadow-sm text-left overflow-hidden">
                <div className="px-6 py-4 bg-red-50 border-b border-red-100 flex justify-between items-center">
                    <h3 className="text-red-800 font-bold flex items-center">
                        <ShieldAlert className="w-5 h-5 mr-2" />
                        AI Distress Triggers (Last 24h)
                    </h3>
                </div>
                <div className="p-0">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-white text-slate-500 font-medium border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-3">Time</th>
                                <th className="px-6 py-3">Audio Source</th>
                                <th className="px-6 py-3">Detected Intent</th>
                                <th className="px-6 py-3">Location Ping</th>
                                <th className="px-6 py-3">AI Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            {SOS_MOCK.map(sos => (
                                <tr key={sos.id}>
                                    <td className="px-6 py-4 text-xs font-semibold text-slate-500">{sos.time}</td>
                                    <td className="px-6 py-4 text-slate-700">{sos.patient}</td>
                                    <td className="px-6 py-4 font-bold text-red-600 flex items-center">
                                        <AlertTriangle className="w-4 h-4 mr-1" /> {sos.intent}
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">{sos.location}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={sos.status === 'Resolved' ? 'success' : 'destructive'} className="animate-pulse">
                                            {sos.status}
                                        </Badge>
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
