export interface Article {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
  colorClass: string;
  author: {
    name: string;
    avatar: string;
  };
  readTime: string;
  content?: string;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "LIFE INSURANCE PRICING MODEL",
    excerpt: "Built a mortality-based premium pricing model in R, applying survival analysis and the Lee-Carter method to project life expectancy and calculate fair premiums for term life products.",
    date: "March 2025",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop",
    slug: "life-insurance-pricing-model",
    colorClass: "bg-vibrant-purple",
    author: { name: "Fatin Syafiqah", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
    readTime: "Coursework",
    content: `
      <p>A premium pricing project exploring how actuaries balance risk, profitability, and policyholder fairness in life insurance products.</p>
      <h2>METHODOLOGY</h2>
      <p>I used the Lee-Carter mortality model on Malaysian life tables, projecting future mortality rates and calculating expected present values of benefits and premiums.</p>
      <h2>TOOLS</h2>
      <p>R, Excel, and basic Python for visualization. Outputs included a sensitivity analysis on interest rate assumptions.</p>
      <h2>OUTCOME</h2>
      <p>The final deliverable was a pricing notebook a junior pricing analyst could pick up and adapt, with documented assumptions and reproducible results.</p>
    `,
  },
  {
    id: "2",
    title: "GENERAL INSURANCE LOSS RESERVING",
    excerpt: "Applied chain-ladder and Bornhuetter-Ferguson methods to a motor insurance claims triangle, producing IBNR reserve estimates with bootstrap confidence intervals.",
    date: "February 2025",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=800&fit=crop",
    slug: "loss-reserving-project",
    colorClass: "bg-vibrant-yellow",
    author: { name: "Fatin Syafiqah", avatar: "" },
    readTime: "Coursework",
  },
  {
    id: "3",
    title: "INVESTMENT PORTFOLIO OPTIMIZER",
    excerpt: "Implemented Markowitz mean-variance optimization in Python to construct an efficient frontier from Bursa Malaysia equities, with risk-parity and minimum-variance variants.",
    date: "January 2025",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=800&fit=crop",
    slug: "portfolio-optimizer",
    colorClass: "bg-vibrant-mint",
    author: { name: "Fatin Syafiqah", avatar: "" },
    readTime: "Personal project",
  },
  {
    id: "4",
    title: "PENSION FUND DASHBOARD",
    excerpt: "Designed an interactive Power BI dashboard to visualize pension liabilities, funded ratios, and contribution scenarios for a defined-benefit case study.",
    date: "December 2024",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop",
    slug: "pension-dashboard",
    colorClass: "bg-vibrant-coral",
    author: { name: "Fatin Syafiqah", avatar: "" },
    readTime: "Case study",
  },
];
