import RightArrow from "../assets/icons/arrow-right.svg";
import Check from "../assets/icons/check.svg";

const pricingIcons = {
    benefitIcon: Check,
    actionIcon: RightArrow,
};

export const pricingData = [
    {
        ...pricingIcons,
        title: "Hobby",
        details: "For individual builders and personal projects",
        price: "$0",
        time: "/ month",
        benefit: [
            "Up to 3 Projects",
            "Unlimited Kanban Boards",
            "Standard GitHub Sync",
            "Community Support",
        ],
        plan: "Start Free",
    },
    {
        ...pricingIcons,
        title: "Pro",
        featured: true,
        details: "For fast-moving engineering teams and scaleups",
        price: "$20",
        time: "/ user / month",
        benefit: [
            "Unlimited Projects & Sprints",
            "10,000 AI Agent Executions / mo",
            "Predictive Sprint Analytics",
            "Full Ecosystem Integrations",
            "Priority 24/7 SLA Support",
        ],
        plan: "Upgrade to Pro",
    },
    {
        ...pricingIcons,
        title: "Enterprise",
        details: "For mission-critical compliance & security",
        price: "Custom",
        benefit: [
            "Dedicated SAML SSO & SCIM",
            "Custom Data Residency",
            "99.99% Uptime Guarantee SLA",
            "Dedicated Technical Architect",
        ],
        plan: "Contact Sales",
    },
];
