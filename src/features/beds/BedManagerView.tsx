import { useState } from "react";
import { Bed, UserCheck, Clock, Layers } from "lucide-react";
import { Button, Badge, Card, CardContent } from "../../components/ui";

const BEDS_DATA = [
    // General Ward
    { id: "GW-101", category: "General Ward", status: "Occupied", patient: "Rahul Sharma", details: "Admitted 2 Days ago" },
    { id: "GW-102", category: "General Ward", status: "Available", patient: "-", details: "Ready for allocation" },
    { id: "GW-103", category: "General Ward", status: "Cleaning", patient: "-", details: "Est. 15 mins to clear" },
    { id: "GW-104", category: "General Ward", status: "Occupied", patient: "Vikas Yadav", details: "Discharge Pending" },

    // ICU
    { id: "ICU-1", category: "ICU", status: "Occupied", patient: "Sneha Gupta", details: "Critical, Vitals stable" },
    { id: "ICU-2", category: "ICU", status: "Occupied", patient: "Ramesh Tiwari", details: "Post-surgery observation" },
    { id: "ICU-3", category: "ICU", status: "Available", patient: "-", details: "Ready for emergency" },

    // Operation Theater
    { id: "OT-A", category: "Operation Theater", status: "In Use", patient: "Amit Kumar", details: "Cardiac Bypass (Ongoing)" },
    { id: "OT-B", category: "Operation Theater", status: "Available", patient: "-", details: "Sterilized" },
    { id: "OT-C", category: "Operation Theater", status: "Cleaning", patient: "-", details: "Cleaning after ortho surgery" },
];

export function BedManagerView() {
    const [activeTab, setActiveTab] = useState<"General Ward" | "ICU" | "Operation Theater">("General Ward");

    const filteredBeds = BEDS_DATA.filter(bed => bed.category === activeTab);

    return (
        <div className="w-full space-y-6">

            {/* Top Navigation Tabs for Bed Categories */}
            <div className="flex space-x-2 border-b border-slate-200 pb-4 mb-6">
                <button
                    onClick={() => setActiveTab("General Ward")}
                    className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === "General Ward" ? "bg-blue-600 text-white shadow" : "text-slate-500 hover:bg-slate-100"}`}
                >
                    General Ward
                </button>
                <button
                    onClick={() => setActiveTab("ICU")}
                    className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === "ICU" ? "bg-red-600 text-white shadow" : "text-slate-500 hover:bg-slate-100"}`}
                >
                    Intensive Care (ICU)
                </button>
                <button
                    onClick={() => setActiveTab("Operation Theater")}
                    className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === "Operation Theater" ? "bg-purple-600 text-white shadow" : "text-slate-500 hover:bg-slate-100"}`}
                >
                    Operation Theaters
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-l-4 border-l-blue-500 shadow-sm">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Total in {activeTab}</p>
                            <h3 className="text-2xl font-bold text-slate-800">{filteredBeds.length}</h3>
                        </div>
                        <Layers className="text-blue-500 w-8 h-8 opacity-20" />
                    </CardContent>
                </Card>
                <Card className="border-l-4 border-l-emerald-500 shadow-sm">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Available Options</p>
                            <h3 className="text-2xl font-bold text-slate-800">
                                {filteredBeds.filter(b => b.status === "Available").length}
                            </h3>
                        </div>
                        <UserCheck className="text-emerald-500 w-8 h-8 opacity-20" />
                    </CardContent>
                </Card>
                <Card className="border-l-4 border-l-amber-500 shadow-sm md:col-span-2">
                    <CardContent className="p-4 flex items-center justify-between h-full bg-amber-50 rounded text-amber-800">
                        <div className="flex items-center">
                            <Clock className="w-5 h-5 mr-3" />
                            <p className="font-semibold text-sm">Smart Waitlist Active: Auto-notifying next patient when a slot clears.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm text-left">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-xl">
                    <h2 className="text-lg font-semibold text-slate-800 flex items-center">
                        <Bed className="w-5 h-5 mr-2 text-slate-500" />
                        {activeTab} Live Board
                    </h2>
                    <Button variant="outline" size="sm" className="text-xs">
                        Add New Record
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-white text-slate-500 font-medium border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4">Slot/Bed ID</th>
                                <th className="px-6 py-4">Current Patient</th>
                                <th className="px-6 py-4">Live Status</th>
                                <th className="px-6 py-4">Operational Details</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            {filteredBeds.map((bed) => (
                                <tr key={bed.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-700">{bed.id}</td>
                                    <td className="px-6 py-4 text-slate-800">{bed.patient}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={bed.status === 'Available' ? 'success' : bed.status === 'Cleaning' ? 'warning' : 'destructive'}>
                                            {bed.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">{bed.details}</td>
                                    <td className="px-6 py-4 text-right">
                                        {bed.status === 'Available' && (
                                            <Button size="sm" className="h-8 text-xs bg-blue-600 hover:bg-blue-700">Assign Waitlist</Button>
                                        )}
                                        {bed.status === 'Cleaning' && (
                                            <span className="text-xs font-semibold text-amber-600">Mark as Clean</span>
                                        )}
                                        {(bed.status === 'Occupied' || bed.status === 'In Use') && (
                                            <Button size="sm" variant="outline" className="h-8 text-xs text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300">
                                                Initiate Discharge
                                            </Button>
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
