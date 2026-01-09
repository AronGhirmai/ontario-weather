export default function AlertBadge({ count }: { count: number }) {
    if (count <= 0) return null;

    return (
        <div className="absolute top-4 right-4 bg-red-500 text-white rounded-full px-2.5 py-1 text-xs font-bold alert-badge-pulse shadow-lg z-10 border-2 border-white/30">
            ⚠️ {count} Alert{count > 1 ? 's' : ''}
        </div>
    );
}
