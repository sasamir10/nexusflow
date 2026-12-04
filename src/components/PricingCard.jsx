import { pricingData } from "../data/pricingData";

export default function PricingCard() {
    return (
        <section className="py-24 border-b border-neutral-800 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Heading */}
                <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
                    <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                        [ 05 ] PRICING
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                        Predictable pricing. No hidden fees.
                    </h2>
                    <p className="text-sm text-neutral-400">
                        Start for free on Hobby, or scale to Pro as your
                        engineering squad grows.
                    </p>

                    {/* Monthly / Annual Toggle */}
                    <div className="pt-4 flex items-center justify-center gap-3 font-mono text-xs">
                        <span className="text-white">Monthly</span>
                        <button
                            type="button"
                            role="switch"
                            aria-checked="false"
                            className="relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border border-neutral-700 bg-neutral-900 transition-colors focus:outline-none"
                        >
                            <span className="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition translate-x-0.5 mt-0.5"></span>
                        </button>
                        <span className="text-neutral-500 flex items-center gap-1">
                            Annual
                            <span className="px-1.5 py-0.5 text-[10px] text-emerald-400 bg-emerald-950 border border-emerald-800 rounded">
                                Save 20%
                            </span>
                        </span>
                    </div>
                </div>

                {/* Pricing Cards Grid (Re-usable Component via Array of Objects) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    {pricingData.map((card) => (
                        <div className="p-8 rounded-xl border border-neutral-800 bg-geist-surface flex flex-col justify-between space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-base font-bold text-white">
                                        {card.title}
                                    </h3>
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
                                                src={card.image}
                                                alt=""
                                                className="w-3.5 h-3.5 invert"
                                            />
                                            <span>{list}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <a
                                href="#deploy"
                                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono font-medium text-neutral-300 bg-neutral-900 hover:bg-neutral-800 hover:text-white border border-neutral-800 rounded-lg transition-colors"
                            >
                                <span>{card.plan}</span>
                                <img
                                    src={card.image2}
                                    alt=""
                                    className="w-3.5 h-3.5 invert opacity-70"
                                />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
