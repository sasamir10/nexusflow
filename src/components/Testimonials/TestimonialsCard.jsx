import { testimonialData } from "../../data/testimonialData";

export default function TestimonialsCard() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialData.map((card) => (
                <div className="p-6 rounded-xl border border-neutral-800 bg-geist-surface flex flex-col justify-between space-y-6">
                    <p className="text-sm text-neutral-300 leading-relaxed">
                        {card.description}
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-neutral-900">
                        <img
                            src={card.image}
                            alt="Sarah Chen"
                            className="w-8 h-8 rounded-full border border-neutral-800"
                        />
                        <div>
                            <div className="text-xs font-semibold text-white">
                                {card.name}
                            </div>
                            <div className="text-[11px] font-mono text-neutral-500">
                                {card.designation}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
