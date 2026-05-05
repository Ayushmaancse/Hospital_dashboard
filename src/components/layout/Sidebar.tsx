import { useState } from "react";
import {
    Users, ShieldCheck, UserPlus, Activity,
    ChevronRight, ChevronDown, Bed, Mic, Megaphone, LineChart, Stethoscope, Pill,
    MessageCircleWarning, Map, ClipboardCheck, Smartphone, FileVideo,
    LogOut, CreditCard, MessageCircle, UploadCloud, IndianRupee, FileText, User
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth, hasPermission, type Role } from "../../context/AuthContext";

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    currentRole: Role;
}

interface NavItemConfig {
    tab: string;
    icon: React.ReactNode;
    label: string;
    children?: { tab: string; icon: React.ReactNode; label: string }[];
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-all mb-1 tracking-tight",
                active
                    ? "bg-red-50 text-red-700 border-2 border-red-100 shadow-sm"
                    : "text-black/70 hover:bg-black/[0.03] hover:text-black"
            )}
        >
            <div className="flex items-center space-x-4 text-left min-w-0">
                {icon}
                <span className="truncate">{label}</span>
            </div>
            {active && <ChevronRight className="w-5 h-5 flex-shrink-0 text-red-600" />}
        </button>
    );
}

function DropdownNavItem(
    { icon, label, children, activeTab, setActiveTab }:
        {
            icon: React.ReactNode;
            label: string;
            children: { tab: string; icon: React.ReactNode; label: string }[];
            activeTab: string;
            setActiveTab: (tab: string) => void;
        }
) {
    const isChildActive = children.some(c => activeTab === c.tab);
    const [open, setOpen] = useState(isChildActive);

    const toggleOpen = () => {
        if (!open) {
            setOpen(true);
            // Navigate to first child
            setActiveTab(children[0].tab);
        } else {
            setOpen(false);
        }
    };

    return (
        <div>
            <button
                onClick={toggleOpen}
                className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[15px] font-medium transition-all mb-0.5",
                    isChildActive
                        ? "bg-red-50/50 text-red-700"
                        : "text-black/80 hover:bg-black/5 hover:text-black"
                )}
            >
                <div className="flex items-center space-x-3 text-left min-w-0">
                    {icon}
                    <span className="truncate">{label}</span>
                </div>
                <ChevronDown className={cn(
                    "w-4 h-4 flex-shrink-0 transition-transform duration-200",
                    open ? "rotate-180 text-red-500" : "text-black/40"
                )} />
            </button>
            {open && (
                <div className="ml-4 pl-3 border-l-2 border-red-100 space-y-0.5 mt-0.5 mb-1">
                    {children.map(child => (
                        <button
                            key={child.tab}
                            onClick={() => setActiveTab(child.tab)}
                            className={cn(
                                "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all",
                                activeTab === child.tab
                                    ? "bg-red-50 text-red-700 border border-red-200"
                                    : "text-black/70 hover:bg-black/5 hover:text-black"
                            )}
                        >
                            <div className="w-4 h-4 flex items-center justify-center">
                                {child.icon}
                            </div>
                            <span className="truncate">{child.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export function Sidebar({ activeTab, setActiveTab, currentRole }: SidebarProps) {
    const { user, logout } = useAuth();
    const can = (tab: string) => hasPermission(currentRole, tab);

    const getRoleBadgeColor = () => {
        switch (currentRole) {
            case "Admin": return "bg-red-100 text-red-800";
            case "Front Desk": return "bg-slate-100 text-slate-800";
            case "Doctor": return "bg-red-50 text-red-700";
            case "Lab Tech": return "bg-slate-100 text-slate-800";
            case "Pharmacist": return "bg-red-50 text-red-700";
            case "Nurse": return "bg-slate-100 text-slate-800";
            default: return "bg-slate-100 text-slate-800";
        }
    };

    const analyticsItems: NavItemConfig[] = [
        { tab: "overview", icon: <Activity className="w-5 h-5" />, label: "Overview" },
        { tab: "analytics", icon: <LineChart className="w-5 h-5" />, label: "Revenue & ROI" },
        { tab: "staff", icon: <Stethoscope className="w-5 h-5" />, label: "Staff Stats" },
        { tab: "directory", icon: <Users className="w-5 h-5" />, label: "Staff Directory" },
        { tab: "journey", icon: <Map className="w-5 h-5" />, label: "Patient Journey" },
        { tab: "insurance", icon: <ShieldCheck className="w-5 h-5" />, label: "Insurance" },
        { tab: "abha", icon: <ShieldCheck className="w-5 h-5" />, label: "ABHA Card" },
        { tab: "healthcard", icon: <CreditCard className="w-5 h-5" />, label: "Health Cards" },
    ];

    const opsItems: NavItemConfig[] = [
        { tab: "queue", icon: <Users className="w-5 h-5" />, label: "OPD Queue" },
        { tab: "beds", icon: <Bed className="w-5 h-5" />, label: "Bed Manager" },
        { tab: "icu", icon: <Activity className="w-5 h-5" />, label: "Care Timeline" },
        { tab: "nurselog", icon: <ClipboardCheck className="w-5 h-5" />, label: "Nurse Logs" },
        {
            tab: "labs", icon: <FileVideo className="w-5 h-5" />, label: "Labs & Radiology",
            children: [
                { tab: "labs-queue", icon: <User className="w-4 h-4" />, label: "Live Lab Queue" },
                { tab: "labs-whatsapp", icon: <MessageCircle className="w-4 h-4" />, label: "WhatsApp Messages" },
                { tab: "labs-manual", icon: <UploadCloud className="w-4 h-4" />, label: "Manual Send" },
                { tab: "labs-billing", icon: <IndianRupee className="w-4 h-4" />, label: "Lab Billing" },
            ]
        },
        {
            tab: "pharmacy", icon: <Pill className="w-5 h-5" />, label: "Pharmacy",
            children: [
                { tab: "pharmacy-whatsapp", icon: <MessageCircle className="w-4 h-4" />, label: "WhatsApp Prescriptions" },
                { tab: "pharmacy-feed", icon: <FileText className="w-4 h-4" />, label: "Prescription Feed" },
                { tab: "pharmacy-admitted", icon: <Bed className="w-4 h-4" />, label: "Admitted Meds" },
                { tab: "pharmacy-billing", icon: <IndianRupee className="w-4 h-4" />, label: "Billing" },
                { tab: "pharmacy-upload", icon: <UploadCloud className="w-4 h-4" />, label: "Upload Rx" },
            ]
        },
        { tab: "billing", icon: <CreditCard className="w-5 h-5" />, label: "Billing" },
        { tab: "voice", icon: <Mic className="w-5 h-5" />, label: "Voice AI" },
        { tab: "simulator", icon: <Smartphone className="w-5 h-5" />, label: "WhatsApp Bot" },
    ];

    const marketingItems: NavItemConfig[] = [
        { tab: "leads", icon: <UserPlus className="w-5 h-5" />, label: "Leads CRM" },
        { tab: "marketing", icon: <Megaphone className="w-5 h-5" />, label: "Campaigns" },
        { tab: "reviews", icon: <MessageCircleWarning className="w-5 h-5" />, label: "Review Alerts" },
    ];

    const renderGroup = (title: string, items: NavItemConfig[]) => {
        const visible = items.filter(i => can(i.tab));
        if (visible.length === 0) return null;
        return (
            <div>
                <p className="px-3 text-[10px] font-bold text-red-600 uppercase tracking-wider mb-2">{title}</p>
                {visible.map(item => {
                    if (item.children) {
                        return (
                            <DropdownNavItem
                                key={item.tab}
                                icon={item.icon}
                                label={item.label}
                                children={item.children}
                                activeTab={activeTab}
                                setActiveTab={setActiveTab}
                            />
                        );
                    }
                    return (
                        <NavItem
                            key={item.tab}
                            active={activeTab === item.tab}
                            onClick={() => setActiveTab(item.tab)}
                            icon={item.icon}
                            label={item.label}
                        />
                    );
                })}
            </div>
        );
    };

    return (
        <aside className="w-64 bg-white border-r border-black/10 flex flex-col shadow-sm z-10 transition-all overflow-y-auto">
            <div className="h-16 flex-shrink-0 flex items-center px-6 border-b border-black/5 mb-4 sticky top-0 bg-white z-20">
                <Activity className="h-6 w-6 text-red-600 mr-2" />
                <span className="font-bold text-lg text-black tracking-tight">HospiFlow OS</span>
            </div>

            {/* Role Badge */}
            <div className="px-4 mb-4">
                <div className={cn("px-3 py-2 rounded-lg text-sm font-semibold text-center", getRoleBadgeColor())}>
                    {currentRole} Dashboard
                </div>
            </div>

            <nav className="flex-1 px-4 space-y-5 pb-6">
                {renderGroup("Analytics", analyticsItems)}
                {renderGroup("Operations", opsItems)}
                {renderGroup("Marketing", marketingItems)}
            </nav>

            {/* User + Logout */}
            <div className="p-4 border-t border-black/5 flex-shrink-0 bg-black/[0.02]">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 min-w-0">
                        <div className={cn("w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0", getRoleBadgeColor())}>
                            {(user?.name || "U").substring(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-medium text-black truncate">{user?.name}</p>
                            <p className="text-[11px] text-black/60 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        title="Logout"
                        className="p-2 rounded-lg text-black/40 hover:text-red-600 hover:bg-red-50 transition-colors flex-shrink-0"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </aside>
    );
}
