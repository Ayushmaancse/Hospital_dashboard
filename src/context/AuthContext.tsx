import { createContext, useContext, useState, type ReactNode } from "react";

// ── Roles ──────────────────────────────────────────────────
export type Role = "Admin" | "Doctor" | "Front Desk" | "Pharmacist" | "Lab Tech" | "Nurse";

export interface User {
    name: string;
    email: string;
    role: Role;
    avatar?: string;
}

// ── Preset demo accounts ───────────────────────────────────
export const DEMO_USERS: Record<string, { password: string; user: User }> = {
    "admin@hospiflow.in": {
        password: "admin",
        user: { name: "Dr. Rajiv Kapoor", email: "admin@hospiflow.in", role: "Admin" },
    },
    "doctor@hospiflow.in": {
        password: "doctor",
        user: { name: "Dr. Priya Mehta", email: "doctor@hospiflow.in", role: "Doctor" },
    },
    "frontdesk@hospiflow.in": {
        password: "frontdesk",
        user: { name: "Ankit Sharma", email: "frontdesk@hospiflow.in", role: "Front Desk" },
    },
    "lab@hospiflow.in": {
        password: "lab123",
        user: { name: "Suresh Nair", email: "lab@hospiflow.in", role: "Lab Tech" },
    },
    "pharma@hospiflow.in": {
        password: "pharma",
        user: { name: "Meena Reddy", email: "pharma@hospiflow.in", role: "Pharmacist" },
    },
    "nurse@hospiflow.in": {
        password: "nurse",
        user: { name: "Kavita Singh", email: "nurse@hospiflow.in", role: "Nurse" },
    },
};

// ── RBAC Permissions ───────────────────────────────────────
export const ROLE_PERMISSIONS: Record<Role, string[]> = {
    Admin: [
        "overview", "analytics", "staff", "directory", "journey", "insurance", "healthcard", "abha",
        "queue", "beds", "icu", "nurselog", "labs", "pharmacy", "billing", "voice",
        "leads", "marketing", "reviews", "simulator",
    ],
    "Front Desk": [
        "queue", "healthcard", "abha", "leads", "billing", "simulator",
    ],
    Doctor: [
        "queue", "icu", "labs", "simulator",
    ],
    "Lab Tech": [
        "labs",
    ],
    Pharmacist: [
        "pharmacy",
    ],
    Nurse: [
        "queue", "icu", "nurselog", "simulator",
    ],
};

export function hasPermission(role: Role, tab: string): boolean {
    return ROLE_PERMISSIONS[role]?.includes(tab) ?? false;
}

export function getDefaultTab(role: Role): string {
    return ROLE_PERMISSIONS[role]?.[0] ?? "queue";
}

// ── Context ────────────────────────────────────────────────
interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => { success: boolean; error?: string };
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isAuthenticated: false,
    login: () => ({ success: false }),
    logout: () => { },
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem("hospiflow_user");
        return saved ? JSON.parse(saved) : null;
    });

    const login = (email: string, password: string) => {
        const entry = DEMO_USERS[email.toLowerCase().trim()];
        if (!entry) return { success: false, error: "No account found with this email." };
        if (entry.password !== password) return { success: false, error: "Incorrect password." };
        setUser(entry.user);
        localStorage.setItem("hospiflow_user", JSON.stringify(entry.user));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("hospiflow_user");
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
