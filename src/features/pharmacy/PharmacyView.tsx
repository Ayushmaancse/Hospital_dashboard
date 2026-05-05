import React, { useState, useRef } from "react";
import {
    Pill, Camera, CheckSquare, Image as ImageIcon, ChevronDown, ChevronUp, Bed,
    Send, Package, CheckCircle2,
    Phone, Activity, UploadCloud, User, Stethoscope, Check, Search
} from "lucide-react";
import { Button } from "../../components/ui";
import { cn } from "../../lib/utils";

// ── Pharmacy Billing Types ─────────────────────────────────
interface PharmaBill {
    id: string;
    patient: string;
    phone: string;
    items: string;
    amount: string;
    status: "Paid" | "Pending";
    payLinkSent: boolean;
}

const PHARMA_BILLS: PharmaBill[] = [
    { id: "PB-001", patient: "Rajesh Kumar", phone: "+91 98765 43210", items: "Aspirin 75mg, Atorvastatin 20mg, Metoprolol 25mg", amount: "450", status: "Pending", payLinkSent: false },
    { id: "PB-002", patient: "Anita Sharma", phone: "+91 87654 32109", items: "Diclofenac 50mg, Calcium + Vit D3", amount: "280", status: "Paid", payLinkSent: true },
    { id: "PB-003", patient: "Vikram Patel", phone: "+91 76543 21098", items: "Metformin 500mg, Glimepiride 1mg", amount: "320", status: "Pending", payLinkSent: true },
    { id: "PB-004", patient: "Priya Desai", phone: "+91 65432 10987", items: "Cetirizine 10mg, Betamethasone Cream", amount: "180", status: "Pending", payLinkSent: false },
    { id: "PB-005", patient: "Sunil Verma", phone: "+91 54321 09876", items: "Sumatriptan 50mg, Propranolol 20mg", amount: "560", status: "Paid", payLinkSent: true },
];

// ── WhatsApp Prescription Types ────────────────────────────
interface WhatsAppPrescription {
    id: string;
    patient: string;
    phone: string;
    message: string;
    imageReceived: boolean;
    medicines: string[];
    receivedAt: string;
    status: "Received" | "Packing" | "Ready" | "Completed";
    notificationSent: boolean;
}

const WA_PRESCRIPTIONS: WhatsAppPrescription[] = [
    {
        id: "WP-001", patient: "Rajesh Kumar", phone: "+91 98765 43210",
        message: "Yeh meri prescription hai, please dawai pack kar dijiye",
        imageReceived: true,
        medicines: ["Aspirin 75mg", "Atorvastatin 20mg", "Metoprolol 25mg"],
        receivedAt: "10:05 AM", status: "Packing", notificationSent: false,
    },
    {
        id: "WP-002", patient: "Anita Sharma", phone: "+91 87654 32109",
        message: "Doctor ne yeh medicines likhi hain, photo bhej rahi hoon",
        imageReceived: true,
        medicines: ["Diclofenac 50mg", "Pantoprazole 40mg", "Calcium + Vit D3"],
        receivedAt: "10:20 AM", status: "Received", notificationSent: false,
    },
    {
        id: "WP-003", patient: "Vikram Patel", phone: "+91 76543 21098",
        message: "Please prepare my diabetes medicines as per prescription",
        imageReceived: true,
        medicines: ["Metformin 500mg", "Glimepiride 1mg"],
        receivedAt: "09:45 AM", status: "Ready", notificationSent: false,
    },
];

// ── Prescription Order Types ───────────────────────────────
interface PrescriptionOrder {
    id: string;
    patient: string;
    patientId: string;
    doctor: string;
    department: string;
    source: "WhatsApp Photo" | "Dashboard Upload" | "EHR Auto" | "Nurse Upload";
    imageUrl: string;
    items: { name: string; dosage: string; frequency: string; duration: string }[];
    status: "New" | "Verifying" | "Processing" | "Ready" | "Dispensed";
    urgency: "Critical" | "High" | "Normal" | "Low";
    timestamp: string;
    isAdmitted: boolean;
}

const PRESCRIPTIONS: PrescriptionOrder[] = [
    {
        id: "RX-12345", patient: "Rajesh Kumar", patientId: "PID-98765", doctor: "Dr. Sharma", department: "Cardiology",
        source: "WhatsApp Photo", imageUrl: "#", items: [
            { name: "Aspirin", dosage: "75mg", frequency: "1-0-0", duration: "30 days" },
            { name: "Atorvastatin", dosage: "20mg", frequency: "0-0-1", duration: "30 days" },
        ],
        status: "Processing", urgency: "High", timestamp: "10:05 AM", isAdmitted: false
    },
    {
        id: "RX-12346", patient: "Sunil Verma", patientId: "PID-54321", doctor: "Dr. Sangwan", department: "Neurology",
        source: "Dashboard Upload", imageUrl: "#", items: [
            { name: "Sumatriptan", dosage: "50mg", frequency: "1-0-0", duration: "5 days" },
        ],
        status: "New", urgency: "High", timestamp: "09:15 AM", isAdmitted: true
    },
    {
        id: "RX-12347", patient: "Anita Sharma", patientId: "PID-87654", doctor: "Dr. Verma", department: "Orthopedics",
        source: "Nurse Upload", imageUrl: "#", items: [
            { name: "Diclofenac", dosage: "50mg", frequency: "1-0-1", duration: "7 days" },
        ],
        status: "Verifying", urgency: "Normal", timestamp: "10:20 AM", isAdmitted: false
    },
];

// ── Admitted Meds Types ─────────────────────────────────────
interface AdmittedMedPatient {
    id: string;
    name: string;
    bed: string;
    medications: { name: string; time: string; status: "Given" | "Pending" | "Skipped" }[];
}

const ADMITTED_MEDS: AdmittedMedPatient[] = [
    {
        id: "AP-001", name: "Sunil Verma", bed: "ICU-204",
        medications: [
            { name: "Dopamine Infusion", time: "Every 4 hrs", status: "Given" },
            { name: "Inj. Ceftriaxone", time: "10:00 AM", status: "Pending" },
        ]
    },
    {
        id: "AP-002", name: "Meena Reddy", bed: "Ward-102",
        medications: [
            { name: "Tab. Metformin", time: "09:00 AM", status: "Given" },
            { name: "Tab. Glimepiride", time: "09:00 AM", status: "Given" },
        ]
    }
];

// ── Components ───────────────────────────────────────────────

function PrescriptionUpload({ onUpload }: { onUpload: (file: File) => void }) {
    const fileRef = useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = useState(false);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) onUpload(file);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-black text-black tracking-tight">Manual Prescription Intake</h2>
            <div
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) onUpload(f); }}
                className={cn(
                    "border-4 border-dashed rounded-[32px] p-20 text-center transition-all cursor-pointer shadow-inner",
                    dragging ? "border-red-600 bg-red-50" : "border-black/5 hover:border-red-600/50 hover:bg-black/[0.01]"
                )}
            >
                <input type="file" ref={fileRef} onChange={handleFile} className="hidden" />
                <div className="flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
                        <Camera className="w-10 h-10 text-red-600" />
                    </div>
                    <div className="space-y-2">
                        <p className="text-xl font-black text-black uppercase tracking-tight">Drop Prescription Image</p>
                        <p className="text-sm text-black/40 font-black uppercase tracking-[0.2em]">High Res PDF / JPEG / PNG</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── Main View ───────────────────────────────────────────────
type PharmTab = "whatsapp" | "feed" | "admitted" | "billing" | "upload";

export function PharmacyView({ initialTab = "whatsapp" }: { initialTab?: PharmTab }) {
    const tab = initialTab;
    const [waRx, setWaRx] = useState(WA_PRESCRIPTIONS);
    const [prescriptions, setPrescriptions] = useState(PRESCRIPTIONS);
    const [pharmaBills, setPharmaBills] = useState(PHARMA_BILLS);
    const [filterStatus, setFilterStatus] = useState<PrescriptionOrder["status"] | "all">("all");
    const [expandedWaRx, setExpandedWaRx] = useState<string | null>(null);
    const [expandedFeedRx, setExpandedFeedRx] = useState<string | null>(null);

    const advanceWaRx = (id: string, newStatus: WhatsAppPrescription["status"]) => {
        setWaRx(prev => prev.map(rx => rx.id === id ? { ...rx, status: newStatus } : rx));
    };

    const advanceOrder = (id: string, nextStatus: PrescriptionOrder["status"]) => {
        setPrescriptions(prev => prev.map(p => p.id === id ? { ...p, status: nextStatus } : p));
    };

    const sendPharmPayLink = (id: string) => {
        setPharmaBills(prev => prev.map(b => b.id === id ? { ...b, payLinkSent: true } : b));
    };

    const handleUpload = (file: File) => {
        alert(`Uploading ${file.name}...`);
    };

    const counts = {
        New: prescriptions.filter(p => p.status === "New").length + waRx.filter(r => r.status === "Received").length,
        Verifying: prescriptions.filter(p => p.status === "Verifying").length,
        Processing: prescriptions.filter(p => p.status === "Processing").length + waRx.filter(r => r.status === "Packing").length,
        Ready: prescriptions.filter(p => p.status === "Ready").length + waRx.filter(r => r.status === "Ready").length,
    };

    const filteredRx = filterStatus === "all" ? prescriptions : prescriptions.filter(p => p.status === filterStatus);

    const getStatusStyle = (s: string) => {
        switch (s) {
            case "Received":
            case "New": return { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-600", border: "border-red-100" };
            case "Packing":
            case "Processing":
            case "Verifying": return { bg: "bg-black", text: "text-white", dot: "bg-white", border: "border-black" };
            case "Ready": return { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-600", border: "border-green-100" };
            default: return { bg: "bg-black/5", text: "text-black/40", dot: "bg-black/20", border: "border-transparent" };
        }
    };

    return (
        <div className="w-full space-y-6 text-left">

            {/* KPI Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-red-50 p-3.5 rounded-2xl"><Camera className="w-7 h-7 text-red-600" /></div>
                    <div>
                        <p className="text-3xl font-black text-black tracking-tighter">{counts.New}</p>
                        <p className="text-xs font-black text-black/30 uppercase tracking-widest">New Requests</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-black/5 p-3.5 rounded-2xl"><Activity className="w-7 h-7 text-black" /></div>
                    <div>
                        <p className="text-3xl font-black text-black tracking-tighter">{counts.Verifying + counts.Processing}</p>
                        <p className="text-xs font-black text-black/30 uppercase tracking-widest">Packing Loop</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-red-50 p-3.5 rounded-2xl"><CheckSquare className="w-7 h-7 text-red-600" /></div>
                    <div>
                        <p className="text-3xl font-black text-black tracking-tighter">{counts.Ready}</p>
                        <p className="text-xs font-black text-black/30 uppercase tracking-widest">Ready Dispatch</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/10 flex items-center gap-5 shadow-sm">
                    <div className="bg-black/5 p-3.5 rounded-2xl"><Bed className="w-7 h-7 text-black" /></div>
                    <div>
                        <p className="text-3xl font-black text-black tracking-tighter">{ADMITTED_MEDS.length}</p>
                        <p className="text-xs font-black text-black/30 uppercase tracking-widest">Bedside Logic</p>
                    </div>
                </div>
            </div>

            {/* ═══ Tab: WhatsApp Prescriptions ═══ */}
            {tab === "whatsapp" && (
                <div className="space-y-6">
                    <p className="text-base text-black/60 font-medium italic">Monitor incoming medicine photos from the WhatsApp Bot. Verify AI extraction and authorize packing.</p>

                    <div className="grid grid-cols-1 gap-4">
                        {waRx.map(rx => {
                            const st = getStatusStyle(rx.status);
                            const isExpanded = expandedWaRx === rx.id;

                            return (
                                <div key={rx.id} className="bg-white border border-black/10 rounded-[28px] overflow-hidden shadow-sm hover:border-red-600/30 transition-all group">
                                    <div
                                        onClick={() => setExpandedWaRx(isExpanded ? null : rx.id)}
                                        className="p-6 flex items-start justify-between gap-5 cursor-pointer hover:bg-black/[0.01]"
                                    >
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="font-black text-black text-xl uppercase tracking-tighter group-hover:text-red-700 transition-colors">{rx.patient}</span>
                                                <span className="text-sm text-black/30 font-black font-mono tracking-widest uppercase">{rx.phone}</span>
                                                <span className={cn("text-xs font-black px-3 py-1 rounded-xl uppercase tracking-[0.15em] border ml-3 shadow-sm", st.bg, st.text, st.border)}>
                                                    {rx.status}
                                                </span>
                                            </div>
                                            <p className="text-[15px] text-black/40 font-bold bg-black/[0.02] inline-block px-4 py-1 rounded-xl border border-black/5 italic">"{rx.message}"</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-xs font-black text-black/20 uppercase tracking-[0.2em]">{rx.receivedAt}</span>
                                            <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center">
                                                {isExpanded ? <ChevronUp className="w-6 h-6 text-red-600" /> : <ChevronDown className="w-6 h-6 text-black/20" />}
                                            </div>
                                        </div>
                                    </div>

                                    {isExpanded && (
                                        <div className="px-8 pb-10 pt-4 bg-red-50/20 animate-in slide-in-from-top-4 duration-300">
                                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                                {/* Left: Medicine List */}
                                                <div className="space-y-5">
                                                    <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-red-100 pb-2">AI EXTRACTED MEDICINES</h4>
                                                    <div className="flex flex-wrap gap-3">
                                                        {rx.medicines.map((med, i) => (
                                                            <div key={i} className="flex items-center gap-3 bg-white border border-red-200 px-4 py-2.5 rounded-2xl shadow-sm">
                                                                <Pill className="w-5 h-5 text-red-600" />
                                                                <span className="text-base font-black text-black tracking-tight">{med}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <div className="mt-6 p-5 bg-white border-2 border-red-100/50 rounded-[28px] shadow-inner">
                                                        <p className="text-xs font-black text-red-700 uppercase tracking-widest flex items-center gap-2 mb-3">
                                                            <ImageIcon className="w-5 h-5" /> ATTACHED PRESCRIPTION
                                                        </p>
                                                        <div className="w-full aspect-[4/3] bg-black/5 rounded-2xl flex flex-col items-center justify-center text-black/20 gap-3 hover:bg-black/[0.08] transition-all cursor-zoom-in">
                                                            <Search className="w-8 h-8" />
                                                            <p className="text-xs font-black uppercase tracking-widest">TAP TO MAGNIFY</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Middle: Actions */}
                                                <div className="space-y-5">
                                                    <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-red-100 pb-2">OPERATIONAL WORKFLOW</h4>
                                                    <div className="space-y-3">
                                                        <Button onClick={() => alert(`Calling ${rx.phone}...`)} className="w-full justify-start h-14 bg-black text-white text-sm font-black rounded-2xl px-6 tracking-widest shadow-xl">
                                                            <Phone className="w-5 h-5 mr-4" /> CALL PATIENT
                                                        </Button>
                                                        <Button
                                                            onClick={() => advanceWaRx(rx.id, "Packing")}
                                                            disabled={rx.status !== "Received"}
                                                            className="w-full justify-start h-14 bg-red-600 text-white text-sm font-black rounded-2xl px-6 tracking-widest shadow-xl shadow-red-200/50"
                                                        >
                                                            <Package className="w-5 h-5 mr-4" /> INITIALIZE PACKING
                                                        </Button>
                                                        <Button
                                                            onClick={() => advanceWaRx(rx.id, "Ready")}
                                                            disabled={rx.status !== "Packing"}
                                                            className="w-full justify-start h-14 bg-red-600 text-white text-sm font-black rounded-2xl px-6 tracking-widest shadow-xl shadow-red-200/50"
                                                        >
                                                            <Check className="w-5 h-5 mr-4" /> MARK AS PACKED (READY)
                                                        </Button>
                                                    </div>
                                                </div>

                                                {/* Right: Delivery */}
                                                <div className="space-y-5">
                                                    <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-red-100 pb-2">FINAL WHATSAPP DISPATCH</h4>
                                                    <div className="p-8 rounded-[28px] border-4 border-dashed border-black/5 flex flex-col items-center justify-center gap-5 hover:border-red-600/50 hover:bg-white transition-all cursor-pointer shadow-inner">
                                                        <UploadCloud className="w-12 h-12 text-black/10" />
                                                        <p className="text-sm font-black text-black uppercase tracking-widest">ATTACH INVOICE PDF</p>
                                                    </div>
                                                    <Button
                                                        onClick={() => advanceWaRx(rx.id, "Completed")}
                                                        disabled={rx.status !== "Ready"}
                                                        className="w-full h-14 bg-white border-2 border-red-600 text-red-600 font-black text-sm rounded-2xl shadow-xl shadow-red-100 hover:bg-red-50 uppercase tracking-[0.2em]"
                                                    >
                                                        <Send className="w-5 h-5 mr-4" /> SEND READY LINK
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ═══ Tab: Prescription Feed ═══ */}
            {tab === "feed" && (
                <div className="space-y-6">
                    <div className="flex gap-3 flex-wrap mb-2">
                        {(["all", "New", "Verifying", "Processing", "Ready"] as const).map(s => (
                            <button
                                key={s}
                                onClick={() => setFilterStatus(s)}
                                className={cn(
                                    "px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] border-2 transition-all shadow-sm",
                                    filterStatus === s
                                        ? "bg-red-600 text-white border-red-600 shadow-red-200"
                                        : "bg-white text-black/30 border-black/5 hover:border-black/20"
                                )}
                            >
                                {s === "all" ? `ALL ORDERS (${prescriptions.length})` : `${s} (${prescriptions.filter(p => p.status === s).length})`}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white border border-black/10 rounded-[32px] overflow-hidden shadow-lg shadow-black/5">
                        <table className="w-full text-base text-left">
                            <thead className="bg-black/[0.02] border-b border-black/10">
                                <tr>
                                    <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest">Patient / Entry Path</th>
                                    <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest">Prescribing Expert</th>
                                    <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest">Dispatch Status</th>
                                    <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest text-right">Expansion</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredRx.map(rx => {
                                    const st = getStatusStyle(rx.status);
                                    const isExpanded = expandedFeedRx === rx.id;

                                    return (
                                        <React.Fragment key={rx.id}>
                                            <tr
                                                onClick={() => setExpandedFeedRx(isExpanded ? null : rx.id)}
                                                className={cn(
                                                    "border-b border-black/5 transition-all cursor-pointer group",
                                                    isExpanded ? "bg-red-50/30" : "hover:bg-black/[0.01]"
                                                )}
                                            >
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-5">
                                                        <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center text-black group-hover:bg-red-50 group-hover:text-red-700 transition-colors">
                                                            <User className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-black text-lg tracking-tighter uppercase">{rx.patient}</p>
                                                            <p className="text-xs text-red-600 font-black uppercase tracking-widest">{rx.source}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <p className="font-black text-black text-[17px] tracking-tight">{rx.doctor}</p>
                                                    <p className="text-xs text-black/30 font-black uppercase tracking-widest">{rx.department}</p>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className={cn("text-xs font-black px-4 py-2 rounded-xl border-2 uppercase tracking-[0.15em] shadow-sm", st.bg, st.text, st.border)}>
                                                        {rx.status}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <div className="flex items-center justify-end">
                                                        <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center">
                                                            {isExpanded ? <ChevronUp className="w-6 h-6 text-red-600" /> : <ChevronDown className="w-6 h-6 text-black/20" />}
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                            {isExpanded && (
                                                <tr className="bg-red-50/10">
                                                    <td colSpan={4} className="px-12 py-10 border-b border-black/5 animate-in slide-in-from-top-6 duration-300">
                                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                                            {/* Items */}
                                                            <div className="space-y-6">
                                                                <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-black/10 pb-2">CLINICAL LINE ITEMS</h4>
                                                                <div className="space-y-3">
                                                                    {rx.items.map((item, index) => (
                                                                        <div key={index} className="flex flex-col p-5 bg-white border-2 border-black/5 rounded-2xl shadow-sm hover:border-red-100 transition-colors">
                                                                            <div className="flex items-center justify-between mb-2">
                                                                                <span className="text-base font-black text-black uppercase tracking-tight">{item.name} {item.dosage}</span>
                                                                                <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-lg font-black uppercase tracking-widest">{item.duration}</span>
                                                                            </div>
                                                                            <p className="text-sm text-black/40 font-black uppercase tracking-wider">FREQUENCE: {item.frequency}</p>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                            {/* Workflow */}
                                                            <div className="space-y-6">
                                                                <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-black/10 pb-2">ORDER FULFILLMENT</h4>
                                                                <div className="flex flex-col gap-3">
                                                                    <Button className="w-full justify-start h-14 bg-black text-white text-sm font-black rounded-2xl px-6 tracking-widest shadow-xl">
                                                                        <Stethoscope className="w-5 h-5 mr-4" /> VERIFY WITH DOCTOR
                                                                    </Button>
                                                                    <Button
                                                                        onClick={() => advanceOrder(rx.id, "Processing")}
                                                                        disabled={rx.status !== "New" && rx.status !== "Verifying"}
                                                                        className="w-full justify-start h-14 bg-red-600 text-white text-sm font-black rounded-2xl px-6 tracking-widest shadow-xl shadow-red-200/50"
                                                                    >
                                                                        <Package className="w-5 h-5 mr-4" /> START FULFILLMENT
                                                                    </Button>
                                                                    <Button
                                                                        onClick={() => advanceOrder(rx.id, "Ready")}
                                                                        disabled={rx.status !== "Processing"}
                                                                        className="w-full justify-start h-14 bg-red-600 text-white text-sm font-black rounded-2xl px-6 tracking-widest shadow-xl shadow-red-200/50"
                                                                    >
                                                                        <CheckSquare className="w-5 h-5 mr-4" /> DISPATCH READY
                                                                    </Button>
                                                                </div>
                                                            </div>

                                                            {/* Final Actions */}
                                                            <div className="space-y-6">
                                                                <h4 className="text-xs font-black text-black/30 uppercase tracking-[0.2em] border-b border-black/10 pb-2">FINAL DISPENSING</h4>
                                                                <div className="p-6 bg-white border-2 border-black/5 rounded-[28px] space-y-4 shadow-inner">
                                                                    <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest">
                                                                        <span className="text-black/30">Patient ID:</span>
                                                                        <span className="text-black font-mono">{rx.patientId}</span>
                                                                    </div>
                                                                    <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest">
                                                                        <span className="text-black/30">Urgency:</span>
                                                                        <span className={cn(rx.urgency === "Critical" ? "text-red-600" : "text-black")}>{rx.urgency}</span>
                                                                    </div>
                                                                </div>
                                                                <Button
                                                                    onClick={() => advanceOrder(rx.id, "Dispensed")}
                                                                    disabled={rx.status !== "Ready"}
                                                                    className="w-full h-16 bg-red-600 hover:bg-red-700 text-white font-black text-base rounded-2xl shadow-2xl shadow-red-200/50 tracking-[0.2em] uppercase"
                                                                >
                                                                    COMPLETE & DISPENSE
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* ═══ Tab: Admitted Meds ═══ */}
            {tab === "admitted" && (
                <div className="space-y-6">
                    <p className="text-base text-black/60 font-medium">Real-time medication tracker synchronized with Nurse eMAR logs. High-alert meds flagged automatically.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {ADMITTED_MEDS.map(p => (
                            <div key={p.id} className="bg-white border border-black/10 rounded-[32px] p-8 shadow-sm group hover:border-red-600/30 transition-all">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-red-700 ring-2 ring-red-100 shadow-sm"><Bed className="w-7 h-7" /></div>
                                        <div>
                                            <p className="font-black text-black text-xl uppercase tracking-tighter">{p.name}</p>
                                            <p className="text-xs text-red-600 font-black uppercase tracking-[0.2em]">{p.bed}</p>
                                        </div>
                                    </div>
                                    <Button size="sm" variant="outline" className="border-black/10 text-black hover:bg-black/5 text-[10px] font-black tracking-widest px-5 h-10 rounded-xl">FULL LOGS</Button>
                                </div>
                                <div className="space-y-3">
                                    {p.medications.map((m, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-5 bg-black/[0.02] border border-black/5 rounded-2xl hover:bg-white transition-all shadow-sm">
                                            <div className="flex items-center gap-4">
                                                <Pill className="w-6 h-6 text-black/10 group-hover:text-red-200 transition-colors" />
                                                <div>
                                                    <p className="text-base font-black text-black tracking-tight">{m.name}</p>
                                                    <p className="text-xs text-black/40 font-bold uppercase tracking-widest">{m.time}</p>
                                                </div>
                                            </div>
                                            <span className={cn(
                                                "text-xs font-black px-4 py-2 rounded-xl uppercase tracking-[0.15em] border shadow-sm",
                                                m.status === "Given" ? "text-green-700 bg-green-50 border-green-100" : "text-red-700 bg-red-50 border-red-100"
                                            )}>{m.status}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ═══ Tab: Billing ═══ */}
            {tab === "billing" && (
                <div className="bg-white border border-black/10 rounded-[32px] overflow-hidden shadow-xl shadow-black/5">
                    <table className="w-full text-base text-left">
                        <thead className="bg-black/[0.02] border-b border-black/10">
                            <tr>
                                <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest">Patient Profile</th>
                                <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest">Active Medicines</th>
                                <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest">Revenue (INR)</th>
                                <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest">Status</th>
                                <th className="px-8 py-6 text-sm font-black text-black uppercase tracking-widest text-right">Action Loop</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pharmaBills.map(bill => (
                                <tr key={bill.id} className="border-b border-black/5 hover:bg-black/[0.01] transition-all group">
                                    <td className="px-8 py-6">
                                        <p className="font-black text-black text-lg tracking-tighter uppercase group-hover:text-red-700 transition-colors">{bill.patient}</p>
                                        <p className="text-xs text-black/40 font-black font-mono tracking-widest">{bill.phone}</p>
                                    </td>
                                    <td className="px-8 py-6 font-bold text-black/80 max-w-xs">{bill.items}</td>
                                    <td className="px-6 py-4 font-black text-black text-3xl tracking-tighter">₹{bill.amount}</td>
                                    <td className="px-8 py-6">
                                        <span className={cn(
                                            "text-xs font-black px-4 py-2 rounded-xl border-2 uppercase tracking-[0.2em] shadow-sm",
                                            bill.status === "Paid" ? "bg-green-50 text-green-700 border-green-100" : "bg-red-50 text-red-700 border-red-100"
                                        )}>{bill.status}</span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        {bill.status === "Pending" ? (
                                            <Button size="sm" onClick={() => sendPharmPayLink(bill.id)} className="bg-red-600 hover:bg-red-700 text-white font-black h-12 px-8 rounded-xl text-xs tracking-[0.2em] uppercase shadow-lg shadow-red-200">
                                                {bill.payLinkSent ? "RE-SEND" : "SEND PAY LINK"}
                                            </Button>
                                        ) : (
                                            <div className="flex items-center justify-end">
                                                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 border-2 border-green-100 shadow-sm"><CheckCircle2 className="w-7 h-7" /></div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* ═══ Tab: Upload ═══ */}
            {tab === "upload" && (
                <div className="max-w-4xl mx-auto py-12 px-6">
                    <PrescriptionUpload onUpload={handleUpload} />
                </div>
            )}
        </div>
    );
}
