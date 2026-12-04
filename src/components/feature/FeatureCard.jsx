import { featureData } from "../../data/featureData";

export default function FeatureCard() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 border border-neutral-800 rounded-xl overflow-hidden">
            {/* cards */}
            {featureData.map((card) => (
                <div className="p-8 bg-geist-surface hover:bg-geist-card transition-colors group">
                    <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white mb-6">
                        <img
                            src={card.image}
                            alt={card.title}
                            className="w-5 h-5 invert"
                        />
                    </div>
                    <div className="text-xs font-mono text-neutral-500 mb-1">
                        {card.title}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-white transition-colors">
                        {card.type}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                        {card.description}
                    </p>
                </div>
            ))}
        </div>
    );
}
