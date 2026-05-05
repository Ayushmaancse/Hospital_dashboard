import { useState } from "react";
import {
    CreditCard, Phone, Calendar, Pill, Stethoscope, Send,
    Clock, Search, Download, Heart, Activity, User
} from "lucide-react";
import { Button } from "../../components/ui";
import { cn } from "../../lib/utils";

// ── Types ──────────────────────────────────────────────────
interface PatientCard {
    id: string;
    name: string;
    age: number;
    gender: "Male" | "Female" | "Other";
    phone: string;
    abhaId: string;
    bloodGroup: string;
    visitDate: string;
    doctor: string;
    department: string;
    diagnosis: string;
    medicines: { name: string; dosage: string; frequency: string; duration: string }[];
    nextVisit?: string;
    cardSent: boolean;
    status: "Active" | "Follow-up Due" | "Completed";
}

// ── Mock Data ──────────────────────────────────────────────
const PATIENTS: PatientCard[] = [
    {
        id: "HC-001", name: "Rajesh Kumar", age: 45, gender: "Male", phone: "+91 98765 43210",
        abhaId: "12-3456-7890-1234", bloodGroup: "B+",
        visitDate: "2026-04-10", doctor: "Dr. Mehta", department: "Cardiology",
        diagnosis: "Mild Hypertension — BP 140/90",
        medicines: [
            { name: "Amlodipine 5mg", dosage: "5mg", frequency: "Once daily", duration: "30 days" },
            { name: "Aspirin 75mg", dosage: "75mg", frequency: "After lunch", duration: "30 days" },
        ],
        nextVisit: "2026-04-17", cardSent: true, status: "Follow-up Due",
    },
    {
        id: "HC-002", name: "Anita Sharma", age: 32, gender: "Female", phone: "+91 87654 32109",
        abhaId: "12-7890-1234-5678", bloodGroup: "O+",
        visitDate: "2026-04-10", doctor: "Dr. Gupta", department: "Orthopaedics",
        diagnosis: "Hairline fracture — Right Wrist",
        medicines: [
            { name: "Diclofenac 50mg", dosage: "50mg", frequency: "Twice daily", duration: "7 days" },
            { name: "Calcium + Vit D3", dosage: "500mg", frequency: "Once daily", duration: "30 days" },
        ],
        nextVisit: "2026-04-17", cardSent: false, status: "Follow-up Due",
    },
];

// ── Card Preview Component ──────────────────────────────
function HealthCardPreview({ patient, onClose }: { patient: PatientCard; onClose: () => void }) {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300" onClick={onClose}>
            <div className="w-full max-w-lg scale-in-center animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
                {/* The "Beautiful" Card Design - Scaled Down */}
                <div className="bg-white rounded-[32px] shadow-2xl overflow-hidden border-4 border-black">
                    {/* Brand Header */}
                    <div className="bg-black px-8 py-6 flex items-center justify-between text-white relative">
                        <div className="flex items-center gap-4 relative z-10">
                            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center">
                                <Heart className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold uppercase tracking-tight">HOSPIFLOW HEALTH</h3>
                                <p className="text-[10px] font-medium text-white/40 uppercase tracking-widest mt-0.5">LIFETIME CARE CARD</p>
                            </div>
                        </div>
                        <div className="text-right relative z-10">
                            <p className="text-[9px] text-white/40 font-semibold uppercase tracking-widest mb-0.5">ABHA ID</p>
                            <p className="text-sm text-white font-medium font-mono">{patient.abhaId}</p>
                        </div>
                    </div>

                    {/* Patient identity */}
                    <div className="px-8 py-6 border-b border-black/5 bg-black/[0.01]">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-black uppercase mb-1">{patient.name}</h1>
                                <p className="text-sm text-black/50 font-medium">
                                    {patient.age}Y · {patient.gender} · BLOOD: <span className="text-red-600">{patient.bloodGroup}</span>
                                </p>
                            </div>
                            <div className="w-14 h-14 bg-black/5 rounded-2xl flex items-center justify-center">
                                <User className="w-7 h-7 text-black/20" />
                            </div>
                        </div>
                    </div>

                    {/* Visit summary */}
                    <div className="px-8 py-6 grid grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div>
                                <p className="text-[10px] font-bold text-black/20 uppercase tracking-widest mb-1">VISIT DATE</p>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-red-600" />
                                    <p className="text-base font-medium text-black">{patient.visitDate}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-black/20 uppercase tracking-widest mb-1">CONSULTANT</p>
                                <div className="flex items-center gap-2">
                                    <Stethoscope className="w-4 h-4 text-red-600" />
                                    <p className="text-base font-medium text-black tracking-tight">{patient.doctor}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4 flex flex-col justify-center">
                            <p className="text-[9px] font-bold text-red-700 uppercase tracking-widest mb-1">DIAGNOSIS</p>
                            <p className="text-sm font-medium text-black leading-tight">{patient.diagnosis}</p>
                        </div>
                    </div>

                    {/* Medicines List */}
                    <div className="px-8 py-6 border-t border-black/5">
                        <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Pill className="w-4 h-4 text-red-600" /> PRESCRIBED MEDICINES
                        </p>
                        <div className="space-y-3">
                            {patient.medicines.map((med, i) => (
                                <div key={i} className="flex items-center justify-between bg-black/[0.02] rounded-xl p-4">
                                    <div>
                                        <p className="text-base font-semibold text-black leading-none mb-1 uppercase">{med.name}</p>
                                        <p className="text-[11px] text-black/40 font-medium">{med.frequency} · {med.duration}</p>
                                    </div>
                                    <span className="px-3 py-1 bg-black text-white text-[9px] font-bold uppercase rounded-lg">
                                        {med.dosage}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Next Follow-up */}
                    {patient.nextVisit && (
                        <div className="px-8 py-4 bg-red-600 flex items-center justify-between text-white">
                            <div className="flex items-center gap-3">
                                <Clock className="w-5 h-5" />
                                <span className="text-sm font-bold uppercase tracking-widest italic">FOLLOW-UP</span>
                            </div>
                            <span className="text-lg font-bold font-mono">{patient.nextVisit}</span>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="bg-black text-white/30 px-8 py-4 text-[9px] font-bold uppercase tracking-widest flex justify-between items-center italic">
                        <span>ID: {patient.id}</span>
                        <span>SHIELD SECURED</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                    <Button className="h-14 bg-white border-2 border-black text-black font-bold text-sm rounded-2xl shadow-xl uppercase">
                        <Download className="w-5 h-5 mr-2" /> PDF
                    </Button>
                    <Button className="h-14 bg-red-600 text-white font-bold text-sm rounded-2xl shadow-xl uppercase">
                        <Send className="w-5 h-5 mr-2" /> WHATSAPP
                    </Button>
                </div>
            </div>
        </div>
    );
}

// ── Main View ──────────────────────────────────────────────
export function HealthCardView() {
    const [patients, setPatients] = useState(PATIENTS);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Follow-up Due" | "Completed">("All");
    const [previewPatient, setPreviewPatient] = useState<PatientCard | null>(null);

    const sendCard = (id: string) => {
        setPatients(prev => prev.map(p => p.id === id ? { ...p, cardSent: true } : p));
    };

    const filtered = patients.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.abhaId.includes(search) || p.phone.includes(search);
        const matchStatus = filterStatus === "All" || p.status === filterStatus;
        return matchSearch && matchStatus;
    });

    return (
        <div className="w-full space-y-6 text-left">
            {/* KPI Header - Scaled Down */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-3xl border border-black/5 flex items-center gap-4 shadow-sm">
                    <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600"><CreditCard className="w-6 h-6" /></div>
                    <div>
                        <p className="text-xl font-bold text-black">{patients.length}</p>
                        <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Lifetime Cards</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-black/5 flex items-center gap-4 shadow-sm">
                    <div className="w-12 h-12 bg-black/5 rounded-2xl flex items-center justify-center text-black"><Clock className="w-6 h-6" /></div>
                    <div>
                        <p className="text-xl font-bold text-black">{patients.filter(p => p.status === "Follow-up Due").length}</p>
                        <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Re-visit Queue</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-black/5 items-center gap-4 shadow-sm hidden md:flex">
                    <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white"><Activity className="w-6 h-6" /></div>
                    <div>
                        <p className="text-xl font-bold text-black">98.2%</p>
                        <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Retention Rate</p>
                    </div>
                </div>
            </div>

            {/* Table Area */}
            <div className="bg-white border border-black/10 rounded-3xl overflow-hidden shadow-sm">
                <div className="p-6 border-b border-black/5 flex items-center justify-between gap-4 bg-black/[0.01]">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20" />
                        <input
                            type="text"
                            placeholder="Find patient..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-black/10 rounded-xl text-sm font-medium focus:outline-none focus:border-red-600 transition-all outline-none"
                        />
                    </div>
                    <div className="flex bg-black/[0.04] p-1 rounded-xl">
                        {(["All", "Active", "Follow-up Due", "Completed"] as const).map(s => (
                            <button
                                key={s}
                                onClick={() => setFilterStatus(s)}
                                className={cn(
                                    "px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-all",
                                    filterStatus === s ? "bg-white text-red-700 shadow-sm" : "text-black/40 hover:text-black"
                                )}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-black/[0.01]">
                            <th className="px-6 py-4 text-[10px] font-bold text-black/40 uppercase tracking-widest">Patient</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-black/40 uppercase tracking-widest">Diagnosis</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-black/40 uppercase tracking-widest">Schedule</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-black/40 uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(p => (
                            <tr key={p.id} className="border-b border-black/5 hover:bg-black/[0.01] transition-all">
                                <td className="px-6 py-4">
                                    <p className="font-semibold text-black text-base uppercase leading-none mb-1">{p.name}</p>
                                    <p className="text-[10px] text-black/40 font-bold uppercase tracking-widest">{p.id} · {p.phone}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm font-medium text-black uppercase tracking-tight">{p.diagnosis}</p>
                                    <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest">{p.doctor}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-[11px] font-bold text-black uppercase tracking-widest">{p.nextVisit || "NONE"}</p>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => setPreviewPatient(p)}
                                            className="px-4 py-2 bg-black text-white text-[9px] font-bold uppercase tracking-widest rounded-lg hover:bg-black/90 transition-all"
                                        >
                                            PREVIEW
                                        </button>
                                        {!p.cardSent ? (
                                            <button
                                                onClick={() => sendCard(p.id)}
                                                className="px-4 py-2 bg-red-600 text-white text-[9px] font-bold uppercase tracking-widest rounded-lg hover:bg-red-700 transition-all"
                                            >
                                                SEND
                                            </button>
                                        ) : (
                                            <div className="px-4 py-2 bg-green-50 text-green-700 border border-green-100 rounded-lg text-[9px] font-bold uppercase tracking-widest">
                                                SENT
                                            </div>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>



            {/* Preview Modal */}
            {previewPatient && <HealthCardPreview patient={previewPatient} onClose={() => setPreviewPatient(null)} />}
        </div>
    );
}
