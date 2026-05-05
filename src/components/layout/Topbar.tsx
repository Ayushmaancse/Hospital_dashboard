import { Search, Bell } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

interface TopbarProps {
    activeTab: string;
}

export function Topbar({ activeTab }: TopbarProps) {
    const { user } = useAuth();

    const getTitle = () => {
        switch (activeTab) {
            case "overview": return "Command Center";
            case "queue": return "Live OPD Queue";
            case "beds": return "Bed Management";
            case "icu": return "ICU & Care Timeline";
            case "voice": return "Voice AI Engine";
            case "analytics": return "Revenue & ROI";
            case "staff": return "Staff Performance";
            case "directory": return "Staff Directory";
            case "nurselog": return "Nurse Logs & Audit";
            case "labs": return "Laboratory Dashboard";
            case "labs-queue": return "Labs — Active Patient Queue";
            case "labs-whatsapp": return "Labs — WhatsApp Messages";
            case "labs-manual": return "Labs — Manual Send";
            case "labs-billing": return "Labs — Billing";
            case "simulator": return "WhatsApp Simulator";
            case "journey": return "Patient Journey";
            case "insurance": return "Insurance Dashboard";
            case "healthcard": return "Health Cards";
            case "abha": return "ABHA Card — Ayushman Bharat";
            case "leads": return "Leads CRM";
            case "marketing": return "Campaigns";
            case "reviews": return "Review Alerts";
            case "pharmacy": return "Pharmacy";
            case "pharmacy-whatsapp": return "Pharmacy — WhatsApp Prescriptions";
            case "pharmacy-feed": return "Pharmacy — Prescription Feed";
            case "pharmacy-admitted": return "Pharmacy — Admitted Meds";
            case "pharmacy-billing": return "Pharmacy — Billing";
            case "pharmacy-upload": return "Pharmacy — Upload Rx";
            case "billing": return "Billing";
            default: return "";
        }
    };

    return (
        <header className="h-20 flex items-center justify-between px-10 border-b border-black/10 bg-white z-10 flex-shrink-0">
            <h1 className="text-3xl font-black text-black flex items-center tracking-tighter uppercase">
                {getTitle()}
            </h1>
            <div className="flex items-center space-x-4">
                <div className="relative">
                    <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-black/30" />
                    <input
                        type="text"
                        placeholder="Search patient, token or lab ID..."
                        className="pl-11 pr-5 py-2.5 bg-black/[0.04] border-none rounded-2xl text-lg font-bold focus:ring-2 focus:ring-red-600 outline-none w-72 transition-all text-black"
                    />
                </div>
                <button className="relative p-3 rounded-2xl hover:bg-red-50 transition-colors">
                    <Bell className="w-6 h-6 text-black" />
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white"></span>
                </button>
                {user && (
                    <div className="hidden md:flex items-center gap-3 pl-5 border-l border-black/10">
                        <span className="text-base font-black text-black uppercase tracking-tighter">{user.name}</span>
                        <span className="text-xs px-2.5 py-1 rounded-lg bg-red-600 text-white font-black uppercase tracking-widest">{user.role}</span>
                    </div>
                )}
            </div>
        </header>
    );
}
