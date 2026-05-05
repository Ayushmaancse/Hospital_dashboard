import React, { useState, useRef } from "react";
import {
    Clock, CheckCircle2,
    FileText, UploadCloud, Send,
    Scan, Magnet, CircleDot, Radio, Droplets, HeartPulse, Heart, FlaskConical, Microscope,
    Search, Activity, Phone, ChevronDown, ChevronUp, Check, ExternalLink
} from "lucide-react";
import { Button } from "../../components/ui";
import { cn } from "../../lib/utils";

// ── Types ──────────────────────────────────────────────────
type TestCategory = "X-Ray" | "MRI" | "CT Scan" | "Ultrasound" | "Blood Test" | "Urine Test" | "ECG" | "Echo" | "Biopsy";

interface LabQueueEntry {
    id: string;
    token: string;
    patientName: string;
    phone: string;
    age: string;
    gender: string;
    doctor: string;
    testType: TestCategory;
    department: string;
    source: "OPD" | "WhatsApp" | "Emergency";
    status: "Received" | "Processing" | "Completed" | "Reported";
    urgency: "Normal" | "Urgent" | "STAT";
    timestamp: string;
}

interface WhatsAppMessage {
    id: string;
    from: string;
    phone: string;
    message: string;
    detectedTest: TestCategory;
    detectedBodyPart?: string;
    timestamp: string;
    status: "New" | "Accepted" | "Rejected";
}

interface ManualSendEntry {
    id: string;
    patientName: string;
    phone: string;
    fileName: string;
    sentAt: string;
    type: "Report" | "Invoice";
}

interface LabBill {
    id: string;
    patient: string;
    phone: string;
    test: string;
    amount: string;
    status: "Paid" | "Pending";
    payLinkSent: boolean;
}

// ── Test category config ───────────────────────────────────
const testCategories: { key: TestCategory; label: string; icon: React.ReactNode }[] = [
    { key: "X-Ray", label: "X-Ray", icon: <Scan className="w-4 h-4" /> },
    { key: "MRI", label: "MRI", icon: <Magnet className="w-4 h-4" /> },
    { key: "CT Scan", label: "CT Scan", icon: <CircleDot className="w-4 h-4" /> },
    { key: "Ultrasound", label: "Ultrasound", icon: <Radio className="w-4 h-4" /> },
    { key: "Blood Test", label: "Blood", icon: <Droplets className="w-4 h-4" /> },
    { key: "ECG", label: "ECG", icon: <HeartPulse className="w-4 h-4" /> },
    { key: "Echo", label: "Echo", icon: <Heart className="w-4 h-4" /> },
    { key: "Urine Test", label: "Urine", icon: <FlaskConical className="w-4 h-4" /> },
    { key: "Biopsy", label: "Biopsy", icon: <Microscope className="w-4 h-4" /> },
];

// ── Mock Data ──────────────────────────────────────────────
const LAB_QUEUE: LabQueueEntry[] = [
    { id: "L-201", token: "LAB-045", patientName: "Rajesh Malhotra", phone: "+91 98765 43210", age: "45", gender: "M", doctor: "Dr. Sangwan", testType: "MRI", department: "Radiology", source: "OPD", status: "Received", urgency: "Urgent", timestamp: "10:15 AM" },
    { id: "L-202", token: "LAB-046", patientName: "Suman Lata", phone: "+91 87654 32109", age: "32", gender: "F", doctor: "Dr. Verma", testType: "X-Ray", department: "Radiology", source: "WhatsApp", status: "Processing", urgency: "Normal", timestamp: "10:30 AM" },
    { id: "L-203", token: "LAB-047", patientName: "Arjun Nair", phone: "+91 76543 21098", age: "28", gender: "M", doctor: "Dr. Reddy", testType: "Blood Test", department: "Pathology", source: "Emergency", status: "Completed", urgency: "STAT", timestamp: "10:45 AM" },
    { id: "L-204", token: "LAB-048", patientName: "Anita Rao", phone: "+91 65432 10987", age: "54", gender: "F", doctor: "Dr. Gupta", testType: "CT Scan", department: "Radiology", source: "OPD", status: "Received", urgency: "Normal", timestamp: "11:00 AM" },
    { id: "L-205", token: "LAB-049", patientName: "Vinay Kumar", phone: "+91 54321 09876", age: "12", gender: "M", doctor: "Dr. Khan", testType: "Ultrasound", department: "Radiology", source: "OPD", status: "Reported", urgency: "Normal", timestamp: "11:15 AM" },
];

const WA_MESSAGES: WhatsAppMessage[] = [
    { id: "WA-101", from: "Vikram Patel", phone: "+91 76543 21098", message: "Hello, mujhe blood test karwana hai. Doctor ne bola HbA1c aur lipid panel.", detectedTest: "Blood Test", timestamp: "10:28 AM", status: "Accepted" },
    { id: "WA-102", from: "Priya Desai", phone: "+91 65432 10987", message: "I need ultrasound for stomach pain. Dr Reddy referred me.", detectedTest: "Ultrasound", detectedBodyPart: "Abdomen", timestamp: "10:42 AM", status: "Accepted" },
    { id: "WA-103", from: "Kavita Singh", phone: "+91 21098 76543", message: "Doctor told me to get echo test done. Please book.", detectedTest: "Echo", detectedBodyPart: "Heart", timestamp: "11:10 AM", status: "New" },
    { id: "WA-104", from: "Ramesh Tiwari", phone: "+91 99887 77665", message: "X-ray karwana hai. Left shoulder mein dard hai bohot.", detectedTest: "X-Ray", detectedBodyPart: "Left Shoulder", timestamp: "11:22 AM", status: "New" },
];

const SENT_DOCS: ManualSendEntry[] = [
    { id: "MS-001", patientName: "Rajesh Kumar", phone: "+91 98765 43210", fileName: "ECG_Report_RajeshKumar.pdf", sentAt: "10:45 AM", type: "Report" },
];

const LAB_BILLS: LabBill[] = [
    { id: "LB-001", patient: "Rajesh Kumar", phone: "+91 98765 43210", test: "ECG", amount: "500", status: "Paid", payLinkSent: true },
    { id: "LB-002", patient: "Anita Sharma", phone: "+91 87654 32109", test: "X-Ray (Right Wrist)", amount: "800", status: "Pending", payLinkSent: false },
];

// ── Main View ──────────────────────────────────────────────
type LabTab = "queue" | "whatsapp" | "manual" | "billing";

export function LabReportsView({ initialTab = "queue" }: { initialTab?: LabTab }) {
    const activeTab = initialTab;
    const [labQueue, setLabQueue] = useState(LAB_QUEUE);
    const [waMessages, setWaMessages] = useState(WA_MESSAGES);
    const [sentDocs, setSentDocs] = useState(SENT_DOCS);
    const [labBills, setLabBills] = useState(LAB_BILLS);
    const [expandedRow, setExpandedRow] = useState<string | null>(null);

    // Manual send state
    const [manualPhone, setManualPhone] = useState("");
    const [manualName, setManualName] = useState("");
    const [manualFileName, setManualFileName] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const acceptMessage = (id: string) => {
        const msg = waMessages.find(m => m.id === id);
        if (msg) {
            const newQueueEntry: LabQueueEntry = {
                id: `L-${200 + labQueue.length + 1}`,
                token: `LAB-${String(50 + labQueue.length + 1).padStart(3, '0')}`,
                patientName: msg.from,
                phone: msg.phone,
                age: "—",
                gender: "—",
                doctor: "Referrer (WA)",
                testType: msg.detectedTest,
                department: msg.detectedTest.includes("Blood") || msg.detectedTest.includes("Urine") ? "Pathology" : "Radiology",
                source: "WhatsApp",
                status: "Received",
                urgency: "Normal",
                timestamp: "Just now"
            };
            setLabQueue(prev => [newQueueEntry, ...prev]);
            setWaMessages(prev => prev.map(m => m.id === id ? { ...m, status: "Accepted" as const } : m));
        }
    };

    const updateQueueStatus = (id: string, newStatus: LabQueueEntry["status"]) => {
        setLabQueue(prev => prev.map(entry => entry.id === id ? { ...entry, status: newStatus } : entry));
    };

    const handleManualFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setManualFileName(file.name);
    };

    const sendManualDoc = () => {
        if (manualPhone && manualName && manualFileName) {
            const entry: ManualSendEntry = {
                id: `MS-${String(sentDocs.length + 1).padStart(3, "0")}`,
                patientName: manualName,
                phone: manualPhone,
                fileName: manualFileName,
                sentAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                type: "Report",
            };
            setSentDocs(prev => [entry, ...prev]);
            setManualPhone("");
            setManualName("");
            setManualFileName("");
        }
    };

    const sendPayLink = (id: string) => {
        setLabBills(prev => prev.map(b => b.id === id ? { ...b, payLinkSent: true } : b));
    };

    const getStatusStyles = (status: LabQueueEntry["status"]) => {
        switch (status) {
            case "Received": return "bg-red-50 text-red-700 border-red-100";
            case "Processing": return "bg-black text-white";
            case "Completed": return "bg-green-50 text-green-700 border-green-100";
            case "Reported": return "bg-black/5 text-black/40 border-black/5 text-black/40";
            default: return "bg-white border-black/10";
        }
    };

    return (
        <div className="w-full space-y-6 text-left">

            {/* KPI Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-red-50 p-3.5 rounded-2xl"><Activity className="w-6 h-6 text-red-600" /></div>
                    <div>
                        <p className="text-3xl font-black text-black">{labQueue.filter(q => q.status !== "Reported").length}</p>
                        <p className="text-xs font-black text-black/40 uppercase tracking-widest">Active Queue</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-red-50 p-3.5 rounded-2xl"><Clock className="w-6 h-6 text-red-600" /></div>
                    <div>
                        <p className="text-3xl font-black text-black">{waMessages.filter(m => m.status === "New").length}</p>
                        <p className="text-xs font-black text-black/40 uppercase tracking-widest">WA Requests</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-black/5 p-3.5 rounded-2xl"><CheckCircle2 className="w-6 h-6 text-black" /></div>
                    <div>
                        <p className="text-3xl font-black text-black">{labQueue.filter(q => q.status === "Completed").length}</p>
                        <p className="text-xs font-black text-black/40 uppercase tracking-widest">Completed</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-black/5 p-3.5 rounded-2xl"><FileText className="w-6 h-6 text-black" /></div>
                    <div>
                        <p className="text-3xl font-black text-black">{sentDocs.length}</p>
                        <p className="text-xs font-black text-black/40 uppercase tracking-widest">Reports Sent</p>
                    </div>
                </div>
            </div>

            {/* ─── Lab Queue Tab ─── */}
            {activeTab === "queue" && (
                <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                        <div className="relative flex-1 min-w-[350px]">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/20" />
                            <input
                                type="text"
                                placeholder="Search patient name or token ID..."
                                className="w-full pl-12 pr-5 py-3.5 bg-white border border-black/10 rounded-2xl text-base font-bold focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all shadow-sm"
                            />
                        </div>
                    </div>

                    <div className="bg-white border border-black/10 rounded-[24px] overflow-hidden shadow-sm">
                        <table className="w-full text-base text-left">
                            <thead>
                                <tr className="bg-black/[0.02] border-b border-black/10">
                                    <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest">Patient Details</th>
                                    <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest whitespace-nowrap">Doctor / Dept</th>
                                    <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest">Test Details</th>
                                    <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {labQueue.map((entry) => (
                                    <React.Fragment key={entry.id}>
                                        <tr
                                            onClick={() => setExpandedRow(expandedRow === entry.id ? null : entry.id)}
                                            className={cn(
                                                "border-b border-black/5 transition-all cursor-pointer group",
                                                expandedRow === entry.id ? "bg-red-50/20" : "hover:bg-black/[0.01]"
                                            )}
                                        >
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-700 font-black text-sm ring-2 ring-red-100/50">
                                                        {entry.token.slice(-3)}
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-black text-lg group-hover:text-red-700 transition-colors uppercase tracking-tight">{entry.patientName}</p>
                                                        <p className="text-sm text-black/40 font-bold uppercase tracking-wide">#{entry.token} • {entry.age}{entry.gender}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 whitespace-nowrap">
                                                <p className="font-black text-black text-[15px]">{entry.doctor}</p>
                                                <p className="text-xs text-black/40 font-black uppercase tracking-widest">{entry.department}</p>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <span className="p-2.5 rounded-xl bg-black/5 text-black">
                                                        {testCategories.find(t => t.key === entry.testType)?.icon || <Activity className="w-5 h-5" />}
                                                    </span>
                                                    <p className="font-black text-black text-sm uppercase tracking-widest">{entry.testType}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={cn(
                                                    "text-xs font-black px-4 py-2 rounded-xl uppercase tracking-widest border shadow-sm",
                                                    getStatusStyles(entry.status)
                                                )}>
                                                    {entry.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <div className="flex items-center justify-end">
                                                    {expandedRow === entry.id ? <ChevronUp className="w-6 h-6 text-red-600" /> : <ChevronDown className="w-6 h-6 text-black/20" />}
                                                </div>
                                            </td>
                                        </tr>
                                        {expandedRow === entry.id && (
                                            <tr className="bg-red-50/30">
                                                <td colSpan={5} className="px-10 py-8 border-b border-black/5 animate-in slide-in-from-top-4 duration-300">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                                        {/* Metadata */}
                                                        <div className="space-y-5">
                                                            <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-black/5 pb-2">Extended Patient Profile</h4>
                                                            <div className="grid grid-cols-2 gap-6">
                                                                <div>
                                                                    <p className="text-xs font-black text-black/30 uppercase tracking-widest mb-1">Contact</p>
                                                                    <p className="text-base font-black text-black font-mono">{entry.phone}</p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-xs font-black text-black/30 uppercase tracking-widest mb-1">Referral Path</p>
                                                                    <p className="text-base font-black text-red-700 uppercase tracking-tight">{entry.source}</p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-xs font-black text-black/30 uppercase tracking-widest mb-1">Priority</p>
                                                                    <p className={cn("text-base font-black uppercase tracking-tighter", entry.urgency === "Urgent" || entry.urgency === "STAT" ? "text-red-600" : "text-black")}>
                                                                        {entry.urgency}
                                                                    </p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-xs font-black text-black/30 uppercase tracking-widest mb-1">Received</p>
                                                                    <p className="text-base font-black text-black font-mono">{entry.timestamp}</p>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Actions Panel */}
                                                        <div className="space-y-5">
                                                            <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-black/5 pb-2">Operations & Workflow</h4>
                                                            <div className="flex flex-col gap-3">
                                                                <Button onClick={(e) => { e.stopPropagation(); alert(`Calling patient ${entry.phone}...`); }} className="w-full justify-start bg-black hover:bg-black/90 text-white font-black h-14 px-6 text-sm tracking-widest rounded-2xl shadow-lg">
                                                                    <Phone className="w-5 h-5 mr-4" /> CALL PATIENT
                                                                </Button>

                                                                <Button onClick={(e) => { e.stopPropagation(); updateQueueStatus(entry.id, "Processing"); }} disabled={entry.status !== "Received"} className="w-full justify-start bg-red-600 hover:bg-red-700 text-white font-black h-14 px-6 text-sm tracking-widest rounded-2xl shadow-xl shadow-red-200/50 disabled:opacity-50">
                                                                    <Activity className="w-5 h-5 mr-4" /> INITIALIZE SCANNING
                                                                </Button>

                                                                <Button onClick={(e) => { e.stopPropagation(); updateQueueStatus(entry.id, "Completed"); }} disabled={entry.status !== "Processing"} className="w-full justify-start bg-red-600 hover:bg-red-700 text-white font-black h-14 px-6 text-sm tracking-widest rounded-2xl shadow-xl shadow-red-200/50 disabled:opacity-50">
                                                                    <Check className="w-5 h-5 mr-4" /> MARK AS COMPLETED
                                                                </Button>
                                                            </div>
                                                        </div>

                                                        {/* Delivery Panel */}
                                                        <div className="space-y-5">
                                                            <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-black/5 pb-2">Document Delivery</h4>
                                                            <div className="p-6 rounded-[24px] border-2 border-dashed border-black/10 flex flex-col items-center justify-center gap-4 hover:border-red-600/50 hover:bg-white transition-all group/upload cursor-pointer">
                                                                <UploadCloud className="w-10 h-10 text-black/10 group-hover/upload:text-red-600 transition-colors" />
                                                                <div className="text-center">
                                                                    <p className="text-sm font-black text-black uppercase tracking-tight">Upload Diagnostic Report</p>
                                                                    <p className="text-xs text-black/40 font-bold uppercase tracking-widest">Drag PDF or JPG here</p>
                                                                </div>
                                                            </div>
                                                            <Button onClick={(e) => { e.stopPropagation(); updateQueueStatus(entry.id, "Reported"); }} disabled={entry.status !== "Completed"} className="w-full bg-white hover:bg-red-50 text-red-700 border-2 border-red-100 font-black h-14 text-sm tracking-widest rounded-2xl shadow-md disabled:opacity-30 transition-all uppercase">
                                                                <Send className="w-5 h-5 mr-3" /> SEND ON WHATSAPP
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex items-center justify-center py-6 text-xs font-black text-black/20 uppercase tracking-[0.3em]">
                        End of Lab Queue Dashboard
                    </div>
                </div>
            )}

            {/* ─── WhatsApp Messages Tab ─── */}
            {activeTab === "whatsapp" && (
                <div className="space-y-5">
                    <p className="text-base text-black/70 font-medium italic">Incoming patient requests from WhatsApp Bot. Review and accept orders.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {waMessages.map(msg => (
                            <div key={msg.id} className={cn(
                                "bg-white border rounded-[28px] p-6 transition-all hover:shadow-xl",
                                msg.status === "New" ? "border-red-200 shadow-lg shadow-red-50" : "border-black/5"
                            )}>
                                <div className="flex items-start justify-between gap-5 mb-5">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="font-black text-black text-lg uppercase tracking-tighter">{msg.from}</span>
                                            {msg.status === "New" && <span className="bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest">NEW REQUEST</span>}
                                        </div>
                                        <p className="text-[15px] text-black/50 font-bold font-mono tracking-tight bg-black/[0.02] p-4 rounded-2xl italic border border-black/5">"{msg.message}"</p>
                                    </div>
                                    <div className="p-3.5 rounded-2xl bg-red-50 text-red-700 ring-2 ring-red-100 shadow-sm">
                                        {testCategories.find(t => t.key === msg.detectedTest)?.icon || <Activity className="w-6 h-6" />}
                                    </div>
                                </div>
                                <div className="flex items-center justify-between gap-5 border-t border-black/5 pt-5">
                                    <span className="text-xs text-black/40 font-black uppercase tracking-widest flex items-center gap-2">
                                        <Clock className="w-4 h-4" /> {msg.timestamp}
                                    </span>
                                    {msg.status === "New" ? (
                                        <div className="flex gap-3">
                                            <button onClick={() => acceptMessage(msg.id)} className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-black rounded-xl transition-all shadow-lg shadow-red-200 uppercase tracking-widest">ACCEPT</button>
                                            <button className="px-6 py-2.5 bg-black/5 hover:bg-black/10 text-black text-xs font-black rounded-xl transition-all uppercase tracking-widest">REJECT</button>
                                        </div>
                                    ) : (
                                        <span className="text-xs font-black text-red-700 bg-red-50 px-4 py-2 rounded-xl border border-red-100 uppercase tracking-[0.2em]">{msg.status}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ─── Manual Send Tab ─── */}
            {activeTab === "manual" && (
                <div className="max-w-3xl mx-auto space-y-8 py-6">
                    <div className="bg-white border border-black/10 rounded-[32px] p-10 shadow-xl shadow-black/5">
                        <div className="flex items-center gap-5 mb-8">
                            <div className="p-3.5 rounded-2xl bg-red-50 text-red-600 shadow-inner"><UploadCloud className="w-8 h-8" /></div>
                            <div>
                                <h3 className="text-2xl font-black text-black tracking-tight">Manual Dispatch Center</h3>
                                <p className="text-xs text-black/40 font-black uppercase tracking-[0.2em]">DIRECT ENCRYPTED WHATSAPP DELIVERY</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-black/30 uppercase tracking-widest ml-1">Patient Full Name</label>
                                    <input type="text" value={manualName} onChange={e => setManualName(e.target.value)} className="w-full px-6 py-4 bg-black/[0.02] border border-black/5 focus:ring-2 focus:ring-red-600/20 focus:border-red-600 rounded-2xl text-base focus:outline-none transition-all font-black uppercase tracking-tight" placeholder="e.g. RAHUL SHARMA" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-black/30 uppercase tracking-widest ml-1">WhatsApp Number</label>
                                    <input type="text" value={manualPhone} onChange={e => setManualPhone(e.target.value)} className="w-full px-6 py-4 bg-black/[0.02] border border-black/5 focus:ring-2 focus:ring-red-600/20 focus:border-red-600 rounded-2xl text-base focus:outline-none transition-all font-mono font-black" placeholder="+91 00000 00000" />
                                </div>
                            </div>
                            <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-black/10 rounded-[28px] p-16 text-center hover:border-red-600 hover:bg-red-50/20 transition-all cursor-pointer group shadow-inner">
                                <input type="file" ref={fileInputRef} onChange={handleManualFileSelect} className="hidden" />
                                <div className="flex flex-col items-center gap-5">
                                    <div className="w-20 h-20 bg-black/5 group-hover:bg-red-100 rounded-full flex items-center justify-center transition-colors">
                                        <FileText className="w-10 h-10 text-black/20 group-hover:text-red-700 transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-lg font-black text-black uppercase tracking-tight">{manualFileName || "Select Diagnostic Report File"}</p>
                                        <p className="text-xs text-black/40 font-bold uppercase tracking-[0.2em] italic">High Resolution PDF/JPG Mandatory</p>
                                    </div>
                                </div>
                            </div>
                            <Button onClick={sendManualDoc} disabled={!manualName || !manualPhone || !manualFileName} className="w-full h-16 bg-red-600 hover:bg-red-700 text-white font-black text-base rounded-2xl shadow-2xl shadow-red-200 mt-4 tracking-[0.2em] disabled:opacity-50 uppercase">
                                TRIGGER SECURE DISPATCH <ExternalLink className="w-5 h-5 ml-3" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Billing Tab ─── */}
            {activeTab === "billing" && (
                <div className="bg-white border border-black/10 rounded-[28px] overflow-hidden shadow-lg shadow-black/5">
                    <table className="w-full text-base text-left">
                        <thead className="bg-black/[0.02] border-b border-black/10">
                            <tr>
                                <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest">Patient Profile</th>
                                <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest">Assigned Test</th>
                                <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest">Fee (INR)</th>
                                <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest">Status</th>
                                <th className="px-6 py-5 text-sm font-black text-black uppercase tracking-widest text-right">Payment Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {labBills.map(bill => (
                                <tr key={bill.id} className="border-b border-black/5 hover:bg-black/[0.01] transition-all">
                                    <td className="px-6 py-5">
                                        <p className="font-black text-black text-lg tracking-tight uppercase">{bill.patient}</p>
                                        <p className="text-xs text-black/40 font-black font-mono tracking-widest">{bill.phone}</p>
                                    </td>
                                    <td className="px-6 py-5 font-black text-black/80">{bill.test}</td>
                                    <td className="px-6 py-5 font-black text-black text-2xl">₹{bill.amount}</td>
                                    <td className="px-6 py-5">
                                        <span className={cn(
                                            "text-xs font-black px-4 py-2 rounded-xl border uppercase tracking-[0.2em] shadow-sm",
                                            bill.status === "Paid" ? "bg-green-50 text-green-700 border-green-100" : "bg-red-50 text-red-700 border-red-100"
                                        )}>{bill.status}</span>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        {bill.status === "Pending" ? (
                                            <Button size="sm" onClick={() => sendPayLink(bill.id)} className="bg-red-600 hover:bg-red-700 text-white font-black h-12 px-8 rounded-xl text-xs tracking-[0.2em] uppercase shadow-lg shadow-red-100">
                                                {bill.payLinkSent ? "RE-SEND LINK" : "SEND PAY LINK"}
                                            </Button>
                                        ) : (
                                            <div className="flex items-center justify-end">
                                                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 border border-green-100 shadow-sm"><CheckCircle2 className="w-6 h-6" /></div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
