import { useState, useEffect } from "react";
import {
    Phone, Mail, Target, ArrowRight, UserPlus, FileText,
    MessageCircle, Calendar, ShieldCheck, Search
} from "lucide-react";
import { Button } from "../../components/ui";
import { cn } from "../../lib/utils";

// ── Types & Interfaces ──────────────────────────────────
type LeadStatus = "New" | "Contacted" | "Follow-Up" | "Converted" | "Lost";

interface Lead {
    id: string;
    source: "Facebook Ads" | "Website" | "WhatsApp";
    name: string;
    phone: string;
    procedure: string;
    budget: string;
    status: LeadStatus;
    lastContact: string;
    notes: string[];
}

// ── Mock Initial Data ───────────────────────────────────
const INITIAL_LEADS: Lead[] = [
    {
        id: "LD-9021",
        source: "Facebook Ads",
        name: "Priya Sharma",
        phone: "+91 98765 43210",
        procedure: "Lasik Eye Surgery",
        budget: "₹2,00,000",
        status: "New",
        lastContact: "Just Now",
        notes: []
    },
    {
        id: "LD-9022",
        source: "Website",
        name: "Ramesh Patel",
        phone: "+91 87654 32109",
        procedure: "Knee Replacement",
        budget: "₹4,50,000",
        status: "Contacted",
        lastContact: "2 hours ago",
        notes: ["Discussed standard vs premium implants.", "Needs to consult family."]
    },
    {
        id: "LD-9023",
        source: "WhatsApp",
        name: "Anita Desai",
        phone: "+91 76543 21098",
        procedure: "IVF Consultation",
        budget: "₹1,50,000",
        status: "Follow-Up",
        lastContact: "Yesterday",
        notes: ["Very interested. Wants appointment with Dr. Mehta.", "Call back Thursday."]
    }
];

export function LeadsCrmView() {
    const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [newNote, setNewNote] = useState("");

    const filteredLeads = leads.filter(l =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.phone.includes(searchTerm)
    );

    const updateStatus = (id: string, newStatus: LeadStatus) => {
        setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));

        // Execute Cross-Module Simulation if Converted
        if (newStatus === "Converted" && selectedLead) {
            window.dispatchEvent(new CustomEvent("crm-lead-converted", {
                detail: {
                    name: selectedLead.name,
                    procedure: selectedLead.procedure
                }
            }));
        }

        if (selectedLead?.id === id) {
            setSelectedLead(prev => prev ? { ...prev, status: newStatus } : null);
        }
    };

    const addNote = () => {
        if (!selectedLead || !newNote.trim()) return;
        const updatedLead = { ...selectedLead, notes: [...selectedLead.notes, newNote], lastContact: "Just Now" };
        setLeads(prev => prev.map(l => l.id === selectedLead.id ? updatedLead : l));
        setSelectedLead(updatedLead);
        setNewNote("");
    };

    const StatusBadge = ({ status }: { status: LeadStatus }) => {
        const colors = {
            "New": "bg-red-50 text-red-700 border-red-200 animate-pulse",
            "Contacted": "bg-blue-50 text-blue-700 border-blue-200",
            "Follow-Up": "bg-amber-50 text-amber-700 border-amber-200",
            "Converted": "bg-green-50 text-green-700 border-green-200",
            "Lost": "bg-gray-50 text-gray-700 border-gray-200"
        };
        return (
            <span className={cn("px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border", colors[status])}>
                {status}
            </span>
        );
    };

    return (
        <div className="w-full h-[calc(100vh-8rem)] flex gap-6 overflow-hidden">
            {/* 1. Leads List (Left Column) */}
            <div className="w-[450px] bg-white border border-black/10 rounded-3xl flex flex-col shadow-sm flex-shrink-0">
                <div className="p-6 border-b border-black/5 bg-black/[0.01]">
                    <h2 className="text-xl font-bold uppercase tracking-tight flex items-center gap-2 mb-4">
                        <Target className="w-5 h-5 text-red-600" /> Active Leads
                    </h2>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20" />
                        <input
                            type="text"
                            placeholder="Search leads..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-black/10 rounded-xl text-sm font-medium focus:border-red-600 transition-all outline-none"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {filteredLeads.map(lead => (
                        <div
                            key={lead.id}
                            onClick={() => setSelectedLead(lead)}
                            className={cn(
                                "p-5 rounded-2xl border cursor-pointer transition-all",
                                selectedLead?.id === lead.id
                                    ? "bg-red-50/50 border-red-200 shadow-sm"
                                    : "bg-white border-black/10 hover:border-red-600/30 hover:shadow-sm"
                            )}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="font-semibold text-black text-base uppercase leading-none">{lead.name}</h3>
                                    <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest mt-1">{lead.source}</p>
                                </div>
                                <StatusBadge status={lead.status} />
                            </div>
                            <div className="flex items-center gap-4 text-[11px] font-bold text-black/60 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-black/30" /> {lead.phone}</span>
                                <span>{lead.procedure}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 2. Lead Detail & Action Panel (Right Column) */}
            <div className="flex-1 bg-white border border-black/10 rounded-3xl flex flex-col shadow-sm overflow-hidden text-left">
                {selectedLead ? (
                    <>
                        <div className="p-8 border-b border-black/5 flex justify-between items-start bg-black/[0.01]">
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 bg-black/5 rounded-2xl flex items-center justify-center text-black">
                                    <UserPlus className="w-8 h-8" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold uppercase tracking-tight text-black">{selectedLead.name}</h1>
                                    <div className="flex items-center gap-3 mt-2">
                                        <p className="text-xs font-bold text-black/40 uppercase tracking-widest">{selectedLead.id} · {selectedLead.phone}</p>
                                        <StatusBadge status={selectedLead.status} />
                                    </div>
                                </div>
                            </div>

                            {/* Conversion Button -> Moves to HMIS */}
                            <Button
                                onClick={() => updateStatus(selectedLead.id, "Converted")}
                                disabled={selectedLead.status === "Converted"}
                                className={cn(
                                    "h-14 px-8 font-bold text-sm tracking-widest uppercase rounded-2xl shadow-xl transition-all flex items-center gap-2",
                                    selectedLead.status === "Converted"
                                        ? "bg-green-50 text-green-700 hover:bg-green-50 shadow-none border border-green-200"
                                        : "bg-red-600 text-white hover:bg-red-700 shadow-red-200"
                                )}
                            >
                                {selectedLead.status === "Converted" ? (
                                    <><ShieldCheck className="w-5 h-5" /> PATIENT CONVERTED</>
                                ) : (
                                    <>CONVERT TO PATIENT <ArrowRight className="w-5 h-5" /></>
                                )}
                            </Button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 grid grid-cols-2 gap-8">
                            {/* CRM Context */}
                            <div className="space-y-8">
                                <div className="bg-red-50/50 border border-red-100 rounded-2xl p-6 space-y-4">
                                    <h4 className="text-[11px] font-bold text-red-700 uppercase tracking-widest flex items-center gap-2">
                                        <Target className="w-4 h-4" /> Acquisition Target
                                    </h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest mb-1">Procedure</p>
                                            <p className="text-base font-semibold text-black">{selectedLead.procedure}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest mb-1">Expected Budget</p>
                                            <p className="text-base font-semibold text-black">{selectedLead.budget}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[11px] font-bold text-black/40 uppercase tracking-widest flex items-center gap-2">
                                        <FileText className="w-4 h-4" /> Counselor Notes
                                    </h4>
                                    <div className="bg-black/[0.02] border border-black/5 rounded-2xl p-5 space-y-3 min-h-[200px]">
                                        {selectedLead.notes.length === 0 ? (
                                            <p className="text-sm font-medium text-black/30 italic text-center py-10">No notes yet.</p>
                                        ) : (
                                            selectedLead.notes.map((note, i) => (
                                                <div key={i} className="bg-white p-3 rounded-xl border border-black/5 text-sm font-medium text-black">
                                                    {note}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                    <div className="flex gap-3">
                                        <input
                                            type="text"
                                            value={newNote}
                                            onChange={e => setNewNote(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && addNote()}
                                            placeholder="Type a note..."
                                            className="flex-1 bg-white border border-black/10 rounded-xl px-4 py-3 text-sm font-medium focus:border-red-600 outline-none"
                                        />
                                        <Button onClick={addNote} className="bg-black text-white hover:bg-black/90 rounded-xl px-6 font-bold uppercase text-xs tracking-widest">
                                            Log
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Automation Actions */}
                            <div className="space-y-6">
                                <h4 className="text-[11px] font-bold text-black/40 uppercase tracking-widest flex items-center gap-2">
                                    <MessageCircle className="w-4 h-4" /> Quick Actions
                                </h4>
                                <div className="grid grid-cols-1 gap-3">
                                    <button
                                        onClick={() => updateStatus(selectedLead.id, "Follow-Up")}
                                        className="w-full bg-white border border-black/10 hover:border-amber-400 hover:bg-amber-50 p-4 rounded-xl flex items-center gap-4 transition-all text-left group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600"><Calendar className="w-5 h-5" /></div>
                                        <div>
                                            <p className="text-sm font-bold text-black uppercase">Schedule Follow-up</p>
                                            <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Mark for callback</p>
                                        </div>
                                    </button>
                                    <button className="w-full bg-white border border-black/10 hover:border-green-400 hover:bg-green-50 p-4 rounded-xl flex items-center gap-4 transition-all text-left">
                                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600"><MessageCircle className="w-5 h-5" /></div>
                                        <div>
                                            <p className="text-sm font-bold text-black uppercase">WhatsApp Nurture</p>
                                            <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Send clinic brochure</p>
                                        </div>
                                    </button>
                                </div>

                                {selectedLead.status === "Converted" && (
                                    <div className="bg-black text-white p-6 rounded-2xl space-y-2 mt-8 animate-in slide-in-from-bottom-4">
                                        <h4 className="text-[11px] font-bold text-red-500 uppercase tracking-widest flex items-center gap-2">
                                            <ShieldCheck className="w-4 h-4" /> System Integration
                                        </h4>
                                        <p className="text-sm font-medium leading-relaxed italic text-white/70">
                                            Success! This lead has been actively inserted into the <span className="text-white font-mono bg-white/10 px-1 rounded">patients</span> table. A UHID has been generated and their notes are now visible to clinical staff in the OPD module.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-black/20">
                        <UserPlus className="w-20 h-20 mb-6" />
                        <h3 className="text-xl font-bold uppercase tracking-tight">No Lead Selected</h3>
                        <p className="text-sm font-medium tracking-widest uppercase mt-2">Select a lead from the list to view details</p>
                    </div>
                )}
            </div>
        </div>
    );
}
