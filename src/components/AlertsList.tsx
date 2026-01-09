import { Alert } from "@/lib/types";

export default function AlertsList({ alerts }: { alerts: Alert[] }) {
    if (!alerts || alerts.length === 0) {
        return (
            <section className="mt-6 mb-8">
                <h2 className="text-xl font-bold mb-4 opacity-90 flex items-center gap-2">
                    <span className="text-2xl">⚠️</span> Active Alerts
                </h2>
                <div className="glass-panel text-center py-8">
                    <p className="text-lg mb-2 opacity-80">No active alerts</p>
                    <p className="text-sm opacity-60">All clear for this location</p>
                </div>
            </section>
        );
    }

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'warning': return 'bg-red-500/20 border-red-500/50 text-red-100';
            case 'watch': return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-100';
            case 'advisory': return 'bg-blue-500/20 border-blue-500/50 text-blue-100';
            default: return 'bg-gray-500/20 border-gray-500/50 text-gray-100';
        }
    };

    return (
        <section className="mt-6 mb-8">
            <h2 className="text-xl font-bold mb-4 opacity-90 flex items-center gap-2">
                <span className="text-2xl">⚠️</span> Active Alerts
            </h2>
            <div className="flex flex-col gap-4">
                {alerts.map((alert) => (
                    <div
                        key={alert.id}
                        className={`p-4 rounded-xl border backdrop-blur-sm ${getSeverityColor(alert.severity)}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-lg leading-tight">{alert.title}</h3>
                            <span className="text-xs uppercase font-bold tracking-wider opacity-60 border border-current px-2 py-0.5 rounded-full">
                                {alert.severity}
                            </span>
                        </div>
                        <p className="text-sm opacity-90 leading-relaxed max-w-prose">
                            {alert.description}
                        </p>
                        <div className="mt-3 text-xs opacity-60 flex gap-4">
                            <span>Ends: {new Date(alert.expires).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            <span>{alert.areaDesc}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
