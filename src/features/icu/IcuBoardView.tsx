import { Activity, BellRing, HeartPulse } from "lucide-react";
import { Badge, Card, CardContent } from "../../components/ui";

const ICU_MOCK = [
    { room: "ICU-01", patient: "Ramesh Tiwari", condition: "Critical but Stable", familyUpdates: "Sent 10m ago", vitals: "HR 88 | BP 120/80" },
    { room: "ICU-02", patient: "Kamala Devi", condition: "Improving", familyUpdates: "Awaiting Update", vitals: "HR 76 | BP 110/70" },
    { room: "OT-A", patient: "Vijay Singh", condition: "Surgery Ongoing", familyUpdates: "Sent 1h ago", vitals: "Monitored" },
];

export function IcuBoardView() {
    return (
        <div className="w-full space-y-6">
            <div className="bg-red-50 border border-red-100 rounded-lg p-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center space-x-3">
                    <HeartPulse className="text-red-500 w-6 h-6 animate-pulse" />
                    <h2 className="text-red-800 font-semibold">Live ICU & OT Family Comm Board</h2>
                </div>
                <p className="text-sm text-red-600">Auto-updating families via WhatsApp to reduce waiting room distress.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ICU_MOCK.map(icu => (
                    <Card key={icu.room} className="shadow-sm border-slate-200">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <Badge variant={icu.room.includes("OT") ? "warning" : "destructive"} className="text-xs">
                                    {icu.room}
                                </Badge>
                                <span className="flex items-center text-xs font-semibold text-slate-500">
                                    <Activity className="w-3 h-3 mr-1" /> {icu.vitals}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-1">{icu.patient}</h3>
                            <p className="text-sm text-slate-600 mb-4">{icu.condition}</p>

                            <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
                                <span className="text-xs text-slate-500 flex items-center">
                                    <BellRing className="w-3 h-3 mr-1" />
                                    Family: {icu.familyUpdates}
                                </span>
                                <button className="text-blue-600 text-xs font-medium hover:underline">
                                    Send WhatsApp Update
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
