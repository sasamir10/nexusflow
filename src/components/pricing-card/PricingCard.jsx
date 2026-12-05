import { pricingData } from "../../data/pricingData";

export default function PricingCard() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {pricingData.map((card) => (
                <div
                    key={card.title}
                    className={`p-8 rounded-xl flex flex-col justify-between space-y-6 ${
                        card.featured
                            ? "border-2 border-white bg-geist-surface shadow-2xl"
                            : "border border-neutral-800 bg-geist-surface"
                    }`}
                >
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-base font-bold text-white">
                                {card.title}
                            </h3>

                            {card.featured && (
                                <span className="px-2 py-0.5 text-[10px] font-mono font-bold text-black bg-white rounded">
                                    POPULAR
                                </span>
                            )}

                            <p className="text-xs text-neutral-400">
                                {card.details}
                            </p>
                        </div>

                        <div className="flex items-baseline gap-1 font-mono">
                            <span
                                className="text-4xl font-bold text-white pricing-value"
                                data-monthly="$0"
                                data-annual="$0"
                            >
                                {card.price}
                            </span>
                            <span className="text-xs text-neutral-500">
                                {card.time}
                            </span>
                        </div>

                        <div className="pt-4 border-t border-neutral-900 space-y-2.5 text-xs text-neutral-300 font-mono">
                            {card.benefit.map((list) => (
                                <div className="flex items-center gap-2">
                                    <img
                                        src={card.benefitIcon}
                                        alt={card.title}
                                        className="w-3.5 h-3.5 invert"
                                    />
                                    <span>{list}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <a
                        className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono font-medium rounded-lg transition-colors ${
                            card.featured
                                ? "text-black bg-white hover:bg-neutral-200"
                                : "text-neutral-300 bg-neutral-900 hover:bg-neutral-800 hover:text-white border border-neutral-800"
                        }`}
                    >
                        <span>{card.plan}</span>
                        <img
                            src={card.actionIcon}
                            alt=""
                            className="w-3.5 h-3.5 invert"
                        />
                    </a>
                </div>
            ))}
        </div>
    );
}
