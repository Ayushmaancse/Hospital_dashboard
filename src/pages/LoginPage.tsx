import { useState } from "react";
import { Activity, LogIn, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth, DEMO_USERS, type Role } from "../context/AuthContext";

export function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        setTimeout(() => {
            const result = login(email, password);
            if (!result.success) setError(result.error || "Login failed.");
            setLoading(false);
        }, 600);
    };

    const quickLogin = (emailKey: string) => {
        const entry = DEMO_USERS[emailKey];
        if (entry) {
            setEmail(emailKey);
            setPassword(entry.password);
            setTimeout(() => login(emailKey, entry.password), 300);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black p-4">
            {/* Background accent */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
            </div>

            <div className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Left: Login Form */}
                <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 border border-black/10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center">
                            <Activity className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-black">HospiFlow OS</h1>
                            <p className="text-sm text-black/60">Hospital Management Platform</p>
                        </div>
                    </div>

                    <h2 className="text-xl font-bold text-black mb-1">Welcome back</h2>
                    <p className="text-sm text-black/60 mb-6">Sign in to access your dashboard</p>

                    {error && (
                        <div className="flex items-center gap-2 p-3 mb-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-black mb-1.5">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="user@hospiflow.in"
                                className="w-full px-4 py-3 bg-white border border-black/20 rounded-xl text-base text-black focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-black mb-1.5">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-xl text-base text-black focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all pr-12"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/40 hover:text-black"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 text-base disabled:opacity-60"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <LogIn className="w-5 h-5" />
                                    Sign In
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Right: Quick Login Cards */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white mb-3">Quick Demo Login</h3>
                    <p className="text-sm text-white/50 mb-4">Click any role to instantly sign in.</p>

                    <div className="grid grid-cols-2 gap-3">
                        {Object.entries(DEMO_USERS).map(([emailKey, { user }]) => (
                            <button
                                key={emailKey}
                                onClick={() => quickLogin(emailKey)}
                                className="p-4 rounded-xl border border-white/10 bg-white/5 text-left transition-all transform hover:scale-[1.02] hover:bg-white/10 active:scale-[0.98]"
                            >
                                <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white text-xs font-bold mb-2">
                                    {user.role.substring(0, 2).toUpperCase()}
                                </div>
                                <p className="text-sm font-bold text-white">{user.role}</p>
                                <p className="text-xs text-white/60">{user.name}</p>
                                <p className="text-[10px] text-white/40 mt-1 font-mono">{emailKey}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
