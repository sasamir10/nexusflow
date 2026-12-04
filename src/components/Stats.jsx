export default function Stats() {
    const statCard = [
        {
            value: "99.99%",
            type: "UPTIME SLA",
            description: "Enterprise grade availability",
        },
        {
            value: "250K+",
            type: "DEVELOPERS",
            description: "Building across 140+ countries",
        },
        {
            value: "15M+",
            type: "BUILDS / MO",
            description: "Automated with zero failures",
        },
        {
            value: "4.9 / 5",
            type: "SATISFACTION",
            description: "From over 3,000+ verified teams",
        },
    ];

    return (
        <section className="py-20 border-b border-neutral-800 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Stat Cards Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {statCard.map((card) => (
                        <div className="space-y-1">
                            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-mono">
                                {card.value}
                            </div>
                            <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                                {card.type}
                            </div>
                            <p className="text-xs text-neutral-400">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
