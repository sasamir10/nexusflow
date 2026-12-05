import { faqData } from "../data/faqData";

export default function FAQ() {
    return (
        <section className="py-24 border-b border-neutral-800 bg-black">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Heading  */}
                <div className="text-left space-y-2 mb-16">
                    <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                        [ 06 ] FAQ
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                        Frequently Asked Questions
                    </h2>
                </div>

                {/* FAQ Accordion List */}
                <div className="divide-y divide-neutral-800 border-y border-neutral-800">
                    {faqData.map((data) => (
                        <div className="faq-item py-6 px-3">
                            <button
                                className="faq-trigger w-full flex items-center justify-between text-left focus:outline-none"
                                aria-expanded="false"
                            >
                                <span className="text-base font-semibold text-white">
                                    {data.title}
                                </span>
                                <img
                                    src={data.image}
                                    alt="Expand"
                                    className="faq-icon w-4 h-4 invert opacity-60 transition-transform"
                                />
                            </button>
                            <div className="faq-content hidden pt-4 text-sm text-neutral-400 leading-relaxed">
                                {data.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
