import Shield from "@/assets/icons/shield.svg";
import Sparkles from "@/assets/icons/sparkles.svg";
import Zap from "@/assets/icons/zap.svg";

export const featureData = [
    {
        id: crypto.randomUUID(),
        title: "01 / AUTOMATIONS",
        type: "AI-Driven Sprints",
        description:
            "Auto-generate PR summaries, triage incoming bug tickets, andbalance developer capacity with natural language prompts.",
        image: Sparkles,
    },
    {
        id: crypto.randomUUID(),
        title: "02 / CANVAS",
        type: "Real-time Architecture Canvas",
        description:
            "Co-design system architectures, map dependencies, and link live GitHub repositories directly into visual planning boards.",
        image: Zap,
    },
    {
        id: crypto.randomUUID(),
        title: "03 / ANALYTICS",
        type: "Predictive Cycle Time",
        description:
            "Machine learning forecasts on deployment bottlenecks, PR review lag times, and sprint velocity trends.",
        image: Sparkles,
    },
    {
        id: crypto.randomUUID(),
        title: "04 / COMPLIANCE",
        type: "SOC2 Type II Security",
        description:
            "End-to-end 256-bit encryption, role-based access control, custom SAML SSO, and complete audit logging by default.",
        image: Shield,
    },
    {
        id: crypto.randomUUID(),
        title: "05 / ECOSYSTEM",
        type: "100+ Integrations",
        description:
            "Bi-directional webhooks and sync with GitHub, GitLab, Jira, Figma, Linear, Slack, Notion, and Datadog.",
        image: Shield,
    },
    {
        id: crypto.randomUUID(),
        title: "06 / PIPELINES",
        type: "Serverless CI/CD Triggers",
        description:
            "Instant execution of build, test, and release gates across isolated edge environments with zero cold starts.",
        image: Zap,
    },
];
