import { useState } from "react";
import {
    Search, Clock, CheckCircle2, AlertTriangle, ArrowRight,
    Phone, MessageCircle, Pill, FileText, Stethoscope, Bed,
    Activity, CreditCard, Star, ChevronDown, ChevronUp
} from "lucide-react";
import { Card, CardContent } from "../../components/ui";

// ── Types ──────────────────────────────────────────────────
interface JourneyStep {
    id: string;
    time: string;
    title: string;
    detail: string;
    status: "done" | "active" | "upcoming" | "alert";
    icon: React.ReactNode;
    channel?: string;
}

interface Patient {
    id: string;
    name: string;
    age: number;
    phone: string;
    condition: string;
    doctor: string;
    admitDate: string;
    status: "active" | "discharged" | "critical";
    steps: JourneyStep[];
}

// ── Mock Data ──────────────────────────────────────────────
const patients: Patient[] = [
    {
        id: "P-1042",
        name: "Rajesh Kumar",
        age: 45,
        phone: "+91 98765 43210",
        condition: "Chest Pain — Cardiology",
        doctor: "Dr. Mehta",
        admitDate: "10 Apr 2026",
        status: "active",
        steps: [
            { id: "s1", time: "08:15 AM", title: "WhatsApp Check-in", detail: "Patient sent symptoms via WhatsApp bot. AI triaged as Priority-2.", status: "done", icon: <MessageCircle className="w-4 h-4" />, channel: "WhatsApp" },
            { id: "s2", time: "08:22 AM", title: "OPD Queue Assigned", detail: "Token #14 assigned. Est. wait 18 min. SMS confirmation sent.", status: "done", icon: <Clock className="w-4 h-4" />, channel: "System" },
            { id: "s3", time: "08:40 AM", title: "Doctor Consultation", detail: "Consulted with Dr. Mehta. ECG & blood work ordered.", status: "done", icon: <Stethoscope className="w-4 h-4" /> },
            { id: "s4", time: "09:05 AM", title: "Lab Tests Collected", detail: "Troponin, CBC, Lipid Panel. Sample sent to lab.", status: "done", icon: <FileText className="w-4 h-4" /> },
            { id: "s5", time: "09:45 AM", title: "Lab Results Ready", detail: "Troponin slightly elevated. Report sent to Dr. Mehta & patient on WhatsApp.", status: "done", icon: <FileText className="w-4 h-4" />, channel: "WhatsApp" },
            { id: "s6", time: "10:00 AM", title: "Admitted — Bed Allotted", detail: "Bed #C-12, Cardiology Ward. Observation for 24 hrs.", status: "active", icon: <Bed className="w-4 h-4" /> },
            { id: "s7", time: "—", title: "Pharmacy Dispatch", detail: "Prescribed meds pending dispatch. Awaiting nurse confirmation.", status: "upcoming", icon: <Pill className="w-4 h-4" /> },
            { id: "s8", time: "—", title: "Discharge & Billing", detail: "Pending doctor approval for discharge.", status: "upcoming", icon: <CreditCard className="w-4 h-4" /> },
            { id: "s9", time: "—", title: "Follow-up Scheduled", detail: "Auto WhatsApp reminder will be sent 3 days post-discharge.", status: "upcoming", icon: <Phone className="w-4 h-4" />, channel: "WhatsApp" },
        ],
    },
    {
        id: "P-1038",
        name: "Anita Sharma",
        age: 32,
        phone: "+91 87654 32109",
        condition: "Fracture — Orthopedics",
        doctor: "Dr. Gupta",
        admitDate: "09 Apr 2026",
        status: "active",
        steps: [
            { id: "s1", time: "02:30 PM", title: "Emergency Walk-in", detail: "Patient arrived with wrist fracture. Triaged as Priority-1.", status: "done", icon: <AlertTriangle className="w-4 h-4" /> },
            { id: "s2", time: "02:40 PM", title: "X-Ray Ordered", detail: "Right wrist AP & lateral views. Report in 20 min.", status: "done", icon: <FileText className="w-4 h-4" /> },
            { id: "s3", time: "03:05 PM", title: "Doctor Consultation", detail: "Dr. Gupta confirmed displaced fracture. Surgery recommended.", status: "done", icon: <Stethoscope className="w-4 h-4" /> },
            { id: "s4", time: "03:30 PM", title: "Insurance Pre-Auth", detail: "Star Health policy verified. Pre-auth approved ₹1.2L.", status: "done", icon: <CreditCard className="w-4 h-4" />, channel: "Insurance" },
            { id: "s5", time: "05:00 PM", title: "Surgery Completed", detail: "ORIF procedure completed. Patient in recovery.", status: "done", icon: <Activity className="w-4 h-4" /> },
            { id: "s6", time: "06:00 PM", title: "Post-Op — Bed Allotted", detail: "Bed #O-05, Ortho Ward. 48 hr observation.", status: "active", icon: <Bed className="w-4 h-4" /> },
            { id: "s7", time: "—", title: "Nurse eMAR Logging", detail: "Pain meds administered every 6 hrs. Next dose at 12 AM.", status: "active", icon: <Pill className="w-4 h-4" /> },
            { id: "s8", time: "—", title: "Discharge & Follow-up", detail: "Expected discharge 11 Apr. Physiotherapy referral pending.", status: "upcoming", icon: <Star className="w-4 h-4" /> },
        ],
    },
    {
        id: "P-1035",
        name: "Vikram Patel",
        age: 58,
        phone: "+91 76543 21098",
        condition: "Diabetes Review — General",
        doctor: "Dr. Singh",
        admitDate: "10 Apr 2026",
        status: "discharged",
        steps: [
            { id: "s1", time: "09:00 AM", title: "Appointment Booked", detail: "Booked via WhatsApp bot for routine diabetes check.", status: "done", icon: <MessageCircle className="w-4 h-4" />, channel: "WhatsApp" },
            { id: "s2", time: "09:30 AM", title: "OPD Queue", detail: "Token #6. Wait time 8 min.", status: "done", icon: <Clock className="w-4 h-4" /> },
            { id: "s3", time: "09:38 AM", title: "Doctor Consultation", detail: "Dr. Singh reviewed HbA1c — 7.2%. Adjusted metformin dose.", status: "done", icon: <Stethoscope className="w-4 h-4" /> },
            { id: "s4", time: "09:50 AM", title: "Prescription Sent", detail: "E-prescription sent to pharmacy + WhatsApp.", status: "done", icon: <Pill className="w-4 h-4" />, channel: "WhatsApp" },
            { id: "s5", time: "10:00 AM", title: "Pharmacy Pickup", detail: "Meds collected. Bill ₹480 paid via UPI.", status: "done", icon: <CreditCard className="w-4 h-4" /> },
            { id: "s6", time: "10:05 AM", title: "Feedback Collected", detail: "Rating: 5/5. Auto Google Review invite sent.", status: "done", icon: <Star className="w-4 h-4" />, channel: "WhatsApp" },
        ],
    },
];

// ── Status helpers ─────────────────────────────────────────
const statusConfig = {
    done: { color: "bg-emerald-500", ring: "ring-emerald-100", text: "text-emerald-700", bg: "bg-emerald-50", label: "Completed" },
    active: { color: "bg-blue-500", ring: "ring-blue-100", text: "text-blue-700", bg: "bg-blue-50", label: "In Progress" },
    upcoming: { color: "bg-slate-300", ring: "ring-slate-100", text: "text-slate-500", bg: "bg-slate-50", label: "Upcoming" },
    alert: { color: "bg-red-500", ring: "ring-red-100", text: "text-red-700", bg: "bg-red-50", label: "Alert" },
};

const patientStatusBadge = {
    active: "bg-blue-50 text-blue-700 border-blue-200",
    discharged: "bg-emerald-50 text-emerald-700 border-emerald-200",
    critical: "bg-red-50 text-red-700 border-red-200",
};

// ── Step Component ─────────────────────────────────────────
function TimelineStep({ step, isLast }: { step: JourneyStep; isLast: boolean }) {
    const cfg = statusConfig[step.status];
    return (
        <div className="flex gap-4">
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ring-4 ${cfg.ring} ${cfg.color} text-white flex-shrink-0`}>
                    {step.status === "done" ? <CheckCircle2 className="w-4 h-4" /> : step.icon}
                </div>
                {!isLast && <div className={`w-0.5 flex-1 mt-1 ${step.status === "done" ? "bg-emerald-200" : "bg-slate-200"}`} />}
            </div>

            {/* Content */}
            <div className={`pb-6 flex-1 ${isLast ? "pb-0" : ""}`}>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono text-slate-400 min-w-[65px]">{step.time}</span>
                    <h4 className={`text-sm font-semibold ${step.status === "upcoming" ? "text-slate-400" : "text-slate-800"}`}>
                        {step.title}
                    </h4>
                    {step.channel && (
                        <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600">{step.channel}</span>
                    )}
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                </div>
                <p className={`text-xs mt-0.5 ${step.status === "upcoming" ? "text-slate-400" : "text-slate-500"}`}>{step.detail}</p>
            </div>
        </div>
    );
}

// ── Patient Card ───────────────────────────────────────────
function PatientJourneyCard({ patient }: { patient: Patient }) {
    const [expanded, setExpanded] = useState(true);
    const doneCount = patient.steps.filter(s => s.status === "done").length;
    const progress = Math.round((doneCount / patient.steps.length) * 100);

    return (
        <Card className="overflow-hidden">
            {/* Header */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full flex items-center justify-between p-5 hover:bg-slate-50/50 transition-colors text-left"
            >
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {patient.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-bold text-slate-800">{patient.name}</h3>
                            <span className="text-xs text-slate-400 font-mono">{patient.id}</span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${patientStatusBadge[patient.status]}`}>
                                {patient.status}
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                            {patient.condition} · {patient.doctor} · Age {patient.age}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    {/* Progress */}
                    <div className="hidden sm:flex items-center gap-2">
                        <div className="w-24 bg-slate-100 rounded-full h-1.5">
                            <div
                                className="h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <span className="text-xs font-semibold text-slate-500">{progress}%</span>
                    </div>
                    {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
            </button>

            {/* Timeline */}
            {expanded && (
                <CardContent className="px-5 pb-5 pt-0">
                    <div className="border-t border-slate-100 pt-4">
                        {patient.steps.map((step, i) => (
                            <TimelineStep key={step.id} step={step} isLast={i === patient.steps.length - 1} />
                        ))}
                    </div>
                </CardContent>
            )}
        </Card>
    );
}

// ── Main View ──────────────────────────────────────────────
export function PatientJourneyView() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<"all" | "active" | "discharged" | "critical">("all");

    const filtered = patients.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.id.toLowerCase().includes(search.toLowerCase()) ||
            p.doctor.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === "all" || p.status === filter;
        return matchSearch && matchFilter;
    });

    const counts = {
        all: patients.length,
        active: patients.filter(p => p.status === "active").length,
        discharged: patients.filter(p => p.status === "discharged").length,
        critical: patients.filter(p => p.status === "critical").length,
    };

    return (
        <div className="w-full space-y-6 text-left">
            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-slate-800">Patient Journey Tracking</h2>
                <p className="text-slate-500 text-sm">End-to-end patient workflow from check-in through discharge.</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilter("all")}>
                    <CardContent className="p-4 text-center">
                        <p className="text-2xl font-bold text-slate-800">{counts.all}</p>
                        <p className="text-xs text-slate-500 font-medium">Total Patients</p>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilter("active")}>
                    <CardContent className="p-4 text-center">
                        <p className="text-2xl font-bold text-blue-600">{counts.active}</p>
                        <p className="text-xs text-slate-500 font-medium">Active</p>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilter("discharged")}>
                    <CardContent className="p-4 text-center">
                        <p className="text-2xl font-bold text-emerald-600">{counts.discharged}</p>
                        <p className="text-xs text-slate-500 font-medium">Discharged</p>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilter("critical")}>
                    <CardContent className="p-4 text-center">
                        <p className="text-2xl font-bold text-red-600">{counts.critical}</p>
                        <p className="text-xs text-slate-500 font-medium">Critical</p>
                    </CardContent>
                </Card>
            </div>

            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search patient, ID, or doctor..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                <div className="flex bg-slate-100 rounded-lg p-1 text-xs">
                    {(["all", "active", "discharged", "critical"] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 rounded-md font-medium capitalize transition-all ${filter === f ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                        >
                            {f} ({counts[f]})
                        </button>
                    ))}
                </div>
            </div>

            {/* Journey Flow Legend */}
            <div className="flex flex-wrap gap-4 text-xs">
                <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Completed
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" /> In Progress
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" /> Upcoming
                </span>
                <span className="flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-indigo-400" /> WhatsApp / System automated
                </span>
            </div>

            {/* Patient Cards */}
            <div className="space-y-4">
                {filtered.length > 0 ? (
                    filtered.map((p) => <PatientJourneyCard key={p.id} patient={p} />)
                ) : (
                    <Card>
                        <CardContent className="p-12 text-center text-slate-400">
                            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
                            <p className="font-medium">No patients found</p>
                            <p className="text-sm">Try adjusting your search or filter.</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
