import {
    Users, AlertTriangle, Target, Network, ShieldCheck, Cpu,
    Layers, Router, Activity, Check, Shield
} from "lucide-react";

// Icon mapping for research pages
export const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
    "users": Users,
    "alert-triangle": AlertTriangle,
    "target": Target,
    "network": Network,
    "shield-check": ShieldCheck,
    "cpu": Cpu,
    "layers": Layers,
    "router": Router,
    "activity": Activity,
    "check": Check,
    "shield": Shield,
};

export function getIcon(iconName: string) {
    return iconMap[iconName] || Layers;
}
