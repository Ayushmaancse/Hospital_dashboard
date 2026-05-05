import { useState, useEffect } from "react";
import { Clock, CheckCircle2, Activity, PhoneCall, Stethoscope, RefreshCcw } from "lucide-react";
import { Button, Badge } from "../../components/ui";
import { MetricCard } from "../../components/MetricCard";
import { cn } from "../../lib/utils";
import { INITIAL_QUEUE } from "./queueData";

interface Doctor {
    id: string;
    name: string;
    specialty?: string;
}

interface Patient {
    id: string;
    name: string;
    symptom: string;
    urgency: string;
    status: string;
    assigned_doctor?: string;
    department?: string;
    room?: string;
    source?: string;
}

const DEPARTMENTS = [
    { key: "all", label: "All Depts", color: "from-indigo-500 to-blue-500" },
    { key: "Cardiology", label: "Cardiology", color: "from-red-500 to-pink-500" },
    { key: "General Medicine", label: "General", color: "from-emerald-500 to-teal-500" },
    { key: "Orthopaedics", label: "Ortho", color: "from-amber-500 to-orange-500" },
    { key: "Pediatrics", label: "Pediatrics", color: "from-sky-500 to-cyan-500" },
    { key: "Psychology", label: "Psychology", color: "from-purple-500 to-violet-500" },
    { key: "ENT", label: "ENT", color: "from-lime-500 to-green-500" },
    { key: "Dermatology", label: "Derma", color: "from-rose-500 to-fuchsia-500" },
];

export function QueueView() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [selectedDoctorId, setSelectedDoctorId] = useState<string>("");

    const [queue, setQueue] = useState<Patient[]>(INITIAL_QUEUE);
    const [activeToken, setActiveToken] = useState<string>("-");
    const [loading, setLoading] = useState(false);

    const [selectedDept, setSelectedDept] = useState("all");

    // Listen for CRM Conversions
    useEffect(() => {
        const handleNewLead = (e: any) => {
            const { name, procedure } = e.detail;
            const newPatient: Patient = {
                id: `T-${106 + Math.floor(Math.random() * 100)}`,
                name,
                symptom: procedure,
                urgency: "High",
                status: "Waiting",
                department: "General Medicine",
                assigned_doctor: "Dr. Amit Kumar",
                room: "OPD 1",
                source: "CRM Lead"
            };
            setQueue(prev => [newPatient, ...prev]);
        };

        window.addEventListener("crm-lead-converted", handleNewLead);
        return () => window.removeEventListener("crm-lead-converted", handleNewLead);
    }, []);

    // 1. Fetch Doctors on Mount
    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await fetch("http://localhost:8000/api/doctors");
                if (res.ok) {
                    const data = await res.json();
                    const configuredData = data.map((d: any, i: number) => ({
                        ...d,
                        specialty: d.specialty || DEPARTMENTS[(i % 7) + 1]?.key || "General Medicine"
                    }));
                    setDoctors(configuredData);
                    if (configuredData.length > 0) setSelectedDoctorId(configuredData[0].id);
                } else {
                    setDoctors([
                        { id: "doc-1", name: "Dr. Sarah Jenkins", specialty: "Cardiology" },
                        { id: "doc-2", name: "Dr. Amit Kumar", specialty: "General Medicine" }
                    ]);
                    setSelectedDoctorId("doc-1");
                }
            } catch {
                setDoctors([
                    { id: "doc-1", name: "Dr. Sarah Jenkins", specialty: "Cardiology" },
                    { id: "doc-2", name: "Dr. Amit Kumar", specialty: "General Medicine" }
                ]);
                setSelectedDoctorId("doc-1");
            }
        };
        fetchDoctors();
    }, []);

    // Filter doctors by dept
    const filteredDoctors = selectedDept === "all"
        ? doctors
        : doctors.filter(doc => (doc.specialty || "General Medicine").includes(selectedDept));

    // Filter queue by dept
    const filteredQueue = selectedDept === "all"
        ? queue
        : queue.filter(q => (q.department || "").includes(selectedDept));

    // 2. Fetch Queue when Doctor changes
    const fetchQueue = async (docId: string) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8000/api/queue/${docId}`);
            if (res.ok) {
                const data = await res.json();
                setActiveToken(data.active_token || "-");
                setQueue(data.waiting_patients || []);
            }
        } catch {
            console.warn("Failed to fetch live queue, retaining current state.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (selectedDoctorId) {
            fetchQueue(selectedDoctorId);
            const interval = setInterval(() => fetchQueue(selectedDoctorId), 5000);
            return () => clearInterval(interval);
        }
    }, [selectedDoctorId]);

    // 3. Call Next
    const handleCallNext = async () => {
        if (!selectedDoctorId) return;
        try {
            const res = await fetch(`http://localhost:8000/api/queue/${selectedDoctorId}/next`, { method: "POST" });
            if (res.ok) await fetchQueue(selectedDoctorId);
        } catch (err) {
            console.error("Failed to call next patient", err);
        }
    };

    const getUrgencyColor = (urgency: string) => {
        switch (urgency?.toLowerCase()) {
            case "critical": return "destructive";
            case "high": return "warning";
            case "low": return "success";
            default: return "secondary";
        }
    };

    const totalWaiting = filteredQueue.filter(q => q.status === "Waiting").length;

    // Count per dept
    const deptCounts = DEPARTMENTS.map(d => ({
        ...d,
        count: d.key === "all" ? queue.length : queue.filter(q => (q.department || "").includes(d.key)).length,
    }));

    return (
        <>
            {/* Department Tabs */}
            <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Departments</h3>
                <div className="flex flex-wrap gap-2">
                    {deptCounts.map(dept => (
                        <button
                            key={dept.key}
                            onClick={() => setSelectedDept(dept.key)}
                            className={cn(
                                "relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border",
                                selectedDept === dept.key
                                    ? "bg-gradient-to-r text-white border-transparent shadow-md " + dept.color
                                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                            )}
                        >
                            {dept.label}
                            {dept.count > 0 && (
                                <span className={cn(
                                    "ml-2 px-1.5 py-0.5 rounded-full text-[11px] font-bold",
                                    selectedDept === dept.key
                                        ? "bg-white/25 text-white"
                                        : "bg-slate-100 text-slate-500"
                                )}>
                                    {dept.count}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Doctor selector */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Select Physician</label>
                    <select
                        value={selectedDoctorId}
                        onChange={(e) => setSelectedDoctorId(e.target.value)}
                        className="bg-white border border-slate-300 text-slate-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-72 p-2.5 shadow-sm"
                    >
                        {filteredDoctors.map(doc => (
                            <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty || "General"})</option>
                        ))}
                    </select>
                </div>
                {loading && <RefreshCcw className="w-5 h-5 text-blue-500 animate-spin" />}
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <MetricCard title="Patients Waiting" value={totalWaiting} icon={<Clock className="text-blue-500" />} trend="+2 from last hour" />
                <MetricCard title="Seen Today" value="24" icon={<CheckCircle2 className="text-emerald-500" />} trend="On track" />
                <MetricCard title="Active Token" value={activeToken || "None"} icon={<Activity className="text-violet-500" />} trend="In Consultation" />
            </div>

            {/* Queue Table */}
            <div className="bg-white border text-left border-slate-200 rounded-xl shadow-sm overflow-hidden transition-all hover:shadow-md">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
                    <h2 className="text-lg font-bold text-slate-800">
                        Current Queue
                        {selectedDept !== "all" && (
                            <span className="ml-2 text-sm font-normal text-slate-400">— {selectedDept}</span>
                        )}
                    </h2>
                    <Button onClick={handleCallNext} className="shadow-sm hover:shadow-md transition-all flex items-center">
                        <PhoneCall className="w-4 h-4 mr-2" />
                        Call Next Patient
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50/80 text-slate-500 font-semibold">
                            <tr>
                                <th className="px-6 py-4">Token</th>
                                <th className="px-6 py-4">Patient</th>
                                <th className="px-6 py-4">Triage Summary</th>
                                <th className="px-6 py-4">Doctor & Room</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredQueue.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                                    <td className="px-6 py-4 font-semibold text-slate-900">
                                        <div className="flex items-center">
                                            <span className={cn("w-2.5 h-2.5 rounded-full mr-2", item.status === 'In Progress' ? 'bg-blue-500 animate-pulse' : 'bg-slate-300')}></span>
                                            {item.id}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-700">
                                        <p className="font-bold">{item.name}</p>
                                        {item.source && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">VIA {item.source}</p>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col items-start gap-1">
                                            <span className="inline-flex items-center bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-medium border border-blue-100">
                                                <Stethoscope className="w-3 h-3 mr-1" />
                                                {item.symptom}
                                            </span>
                                            <Badge variant={getUrgencyColor(item.urgency) as any} className="text-[10px] py-0">{item.urgency || 'Medium'} Urgency</Badge>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.assigned_doctor ? (
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-800">{item.assigned_doctor}</span>
                                                <span className="text-xs text-slate-500">{item.department} &bull; <strong className="text-indigo-600">{item.room}</strong></span>
                                            </div>
                                        ) : (
                                            <span className="text-slate-400 text-xs italic">Pending Routing</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant={item.status === "In Progress" ? "default" : "secondary"}>
                                            {item.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                            {filteredQueue.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No patients waiting in queue</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
