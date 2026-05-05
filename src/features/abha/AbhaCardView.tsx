import { useState } from "react";
import {
    ShieldCheck, Fingerprint, Search,
    Scan, User, MessageCircle, X, ExternalLink
} from "lucide-react";
import { Button } from "../../components/ui";
import { cn } from "../../lib/utils";

// ── Types ──────────────────────────────────────────────────
interface ABHARequest {
    id: string;
    patientName: string;
    phone: string;
    aadhaarNumber?: string;
    aadhaarDocUrl?: string;
    status: "Pending Verification" | "OTP Sent" | "Authenticated" | "Card Generated";
    timestamp: string;
    requestSource: "WhatsApp" | "Portal";
}

const MOCK_REQUESTS: ABHARequest[] = [
    { id: "AB-2104", patientName: "Rahul Bansal", phone: "+91 91234 56789", aadhaarNumber: "XXXX-XXXX-8821", status: "Pending Verification", timestamp: "10:45 AM", requestSource: "WhatsApp" },
    { id: "AB-2105", patientName: "Priya Sharma", phone: "+91 82345 67890", aadhaarDocUrl: "aadhaar_priya.jpg", status: "OTP Sent", timestamp: "11:02 AM", requestSource: "WhatsApp" },
    { id: "AB-2106", patientName: "Amitabh Bachchan", phone: "+91 99911 22233", aadhaarNumber: "XXXX-XXXX-1234", status: "Card Generated", timestamp: "09:30 AM", requestSource: "Portal" },
    { id: "AB-2107", patientName: "Deepika Padukone", phone: "+91 88877 66655", aadhaarNumber: "XXXX-XXXX-5678", status: "Authenticated", timestamp: "10:15 AM", requestSource: "WhatsApp" },
    { id: "AB-2108", patientName: "Shah Rukh Khan", phone: "+91 77766 55544", aadhaarNumber: "XXXX-XXXX-9012", status: "Card Generated", timestamp: "Yesterday", requestSource: "Portal" },
];

export function AbhaCardView() {
    const [requests, setRequests] = useState(MOCK_REQUESTS);
    const [activeTab, setActiveTab] = useState<"pending" | "vault">("pending");
    const [search, setSearch] = useState("");
    const [showSendPrompt, setShowSendPrompt] = useState(false);
    const [promptPhone, setPromptPhone] = useState("");
    const [promptName, setPromptName] = useState("");

    const approveRequest = (id: string, nextStatus: ABHARequest["status"]) => {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status: nextStatus } : r));
    };

    const sendWhatsAppPrompt = () => {
        if (promptPhone && promptName) {
            const newReq: ABHARequest = {
                id: `AB-${2100 + requests.length + 1}`,
                patientName: promptName,
                phone: promptPhone,
                status: "Pending Verification",
                timestamp: "Just now",
                requestSource: "WhatsApp"
            };
            setRequests(prev => [newReq, ...prev]);
            setPromptPhone("");
            setPromptName("");
            setShowSendPrompt(false);
        }
    };

    return (
        <div className="w-full space-y-8 text-left animate-in fade-in duration-500">

            {/* High-Tech Security Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2 bg-gradient-to-br from-black to-slate-900 border border-slate-800 text-white p-8 rounded-3xl flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-red-600/5 group-hover:bg-red-600/10 transition-colors" />
                    <div className="relative z-10 flex justify-between items-start">
                        <div>
                            <h2 className="text-3xl font-black uppercase tracking-tight flex items-center gap-3">
                                <ShieldCheck className="w-8 h-8 text-red-500" /> ABHA Secure Vault
                            </h2>
                            <p className="text-xs font-bold text-white/40 uppercase tracking-[0.3em] mt-2 flex items-center gap-2">
                                <Fingerprint className="w-3 h-3 text-red-500 animate-pulse" /> ABDM Compliant Encrypted Pipeline
                            </p>
                        </div>
                        <Button onClick={() => setShowSendPrompt(true)} className="bg-red-600 hover:bg-red-700 text-white font-bold h-10 px-5 rounded-xl text-[10px] tracking-widest uppercase shadow-lg shadow-red-900/50 transition-all border border-red-500/50">
                            <MessageCircle className="w-3.5 h-3.5 mr-2" /> SEND PROMPT
                        </Button>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-3xl flex flex-col justify-center shadow-sm">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 shadow-black">PENDING VERIFICATION</p>
                    <p className="text-4xl font-black text-slate-900">{requests.filter(r => r.status !== "Card Generated").length}</p>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-3xl flex flex-col justify-center shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Scan className="w-20 h-20 text-green-600" />
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">CARDS GENERATED</p>
                    <p className="text-4xl font-black text-slate-900">{requests.filter(r => r.status === "Card Generated").length}</p>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="space-y-6">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                    <div className="flex bg-black/[0.04] p-1 rounded-xl">
                        <button
                            onClick={() => setActiveTab("pending")}
                            className={cn(
                                "px-6 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all",
                                activeTab === "pending" ? "bg-white text-red-700 shadow-sm" : "text-black/40 hover:text-black"
                            )}
                        >
                            ENROLLMENT ({requests.filter(r => r.status !== "Card Generated").length})
                        </button>
                        <button
                            onClick={() => setActiveTab("vault")}
                            className={cn(
                                "px-6 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all",
                                activeTab === "vault" ? "bg-white text-red-700 shadow-sm" : "text-black/40 hover:text-black"
                            )}
                        >
                            IDENTITY VAULT
                        </button>
                    </div>

                    <div className="relative min-w-[320px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20" />
                        <input
                            type="text"
                            placeholder="Find enrollment..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-black/10 rounded-xl text-sm font-medium focus:outline-none focus:border-red-600 transition-all shadow-sm"
                        />
                    </div>
                </div>

                {activeTab === "pending" && (
                    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg animate-in slide-in-from-bottom-4">
                        <div className="bg-slate-50 border-b border-slate-200 p-6 flex justify-between items-center">
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                <Scan className="w-5 h-5 text-red-600" /> Verification Queue
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/50">
                                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Patient Details</th>
                                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Secure Payload</th>
                                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">State</th>
                                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right border-b border-slate-100">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {requests.filter(r => r.status !== "Card Generated").map(req => (
                                        <tr key={req.id} className="hover:bg-slate-50 transition-colors group relative">
                                            <td className="px-6 py-4 relative">
                                                {/* Status logic indicator indicator */}
                                                {req.status === "Pending Verification" && <div className="absolute left-0 top-0 w-1 h-full bg-red-500" />}
                                                {req.status === "OTP Sent" && <div className="absolute left-0 top-0 w-1 h-full bg-amber-500" />}

                                                <div className="flex items-center gap-3">
                                                    <div className={cn(
                                                        "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                                                        req.status === "Pending Verification" ? "bg-red-50 text-red-700" : "bg-slate-100 text-slate-600"
                                                    )}>
                                                        <User className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900 text-sm uppercase tracking-wide">{req.patientName}</p>
                                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{req.phone} • {req.requestSource}</p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold text-slate-700 inline-block overflow-hidden relative group-hover:border-slate-300 transition-all">
                                                    {req.aadhaarNumber || "DOC_RECEIVED"}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className={cn(
                                                    "inline-flex px-3 py-1 rounded-lg font-bold text-[9px] tracking-widest uppercase border",
                                                    req.status === "Pending Verification" ? "bg-red-50/50 text-red-700 border-red-200 animate-pulse" :
                                                        req.status === "OTP Sent" ? "bg-amber-50 text-amber-700 border-amber-200" :
                                                            "bg-slate-900 text-white border-slate-900"
                                                )}>
                                                    {req.status}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    {req.status === "Pending Verification" && (
                                                        <Button
                                                            onClick={() => approveRequest(req.id, "OTP Sent")}
                                                            className="h-9 px-4 rounded-lg font-bold text-[10px] uppercase tracking-widest bg-slate-900 hover:bg-slate-800 text-white"
                                                        >
                                                            SEND OTP
                                                        </Button>
                                                    )}
                                                    {req.status === "OTP Sent" && (
                                                        <Button
                                                            onClick={() => approveRequest(req.id, "Authenticated")}
                                                            className="h-9 px-4 rounded-lg font-bold text-[10px] uppercase tracking-widest bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/20"
                                                        >
                                                            SYNC ABHA
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {requests.filter(r => r.status !== "Card Generated").length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-20 text-center">
                                                <p className="text-sm font-medium text-slate-400">Queue is clear</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
                {activeTab === "vault" && (
                    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg animate-in slide-in-from-bottom-4">
                        <div className="bg-slate-50 border-b border-slate-200 p-6 flex justify-between items-center">
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-green-600" /> Authorized Identities
                            </h3>
                        </div>
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Patient Data</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">ABDM Identifier (Hash)</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right border-b border-slate-100">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {requests.filter(r => r.status === "Card Generated" || r.status === "Authenticated").map(req => (
                                    <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                                                    <User className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 text-sm uppercase tracking-wide">{req.patientName}</p>
                                                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{req.phone}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-mono text-slate-700 bg-slate-100 inline-block px-3 py-1.5 rounded-lg border border-slate-200">
                                                {req.aadhaarNumber || "VERIFIED_SECURE"}
                                            </p>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="inline-flex items-center justify-end gap-2 bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-xl font-bold text-[10px] uppercase tracking-widest">
                                                <ShieldCheck className="w-4 h-4" /> SECURE SYNCED
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>



            {/* Modal Scaled Down */}
            {showSendPrompt && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-8 py-6 border-b border-black/5 flex justify-between items-center bg-black text-white">
                            <h3 className="text-base font-bold uppercase tracking-tighter flex items-center gap-2">
                                <MessageCircle className="w-5 h-5 text-red-600" /> Enrollment Prompt
                            </h3>
                            <button onClick={() => setShowSendPrompt(false)} className="text-white/40 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-black/30 uppercase tracking-widest ml-1">Name</label>
                                <input
                                    type="text"
                                    value={promptName}
                                    onChange={(e) => setPromptName(e.target.value)}
                                    placeholder="Enter name"
                                    className="w-full px-4 py-3 bg-black/[0.04] border border-transparent focus:border-red-600 rounded-xl text-sm font-medium outline-none transition-all uppercase"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-black/30 uppercase tracking-widest ml-1">Number</label>
                                <input
                                    type="tel"
                                    value={promptPhone}
                                    onChange={(e) => setPromptPhone(e.target.value)}
                                    placeholder="+91..."
                                    className="w-full px-4 py-3 bg-black/[0.04] border border-transparent focus:border-red-600 rounded-xl text-sm font-medium outline-none transition-all font-mono"
                                />
                            </div>
                            <Button onClick={sendWhatsAppPrompt} className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl uppercase">
                                TRIGGER PROMPT <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
