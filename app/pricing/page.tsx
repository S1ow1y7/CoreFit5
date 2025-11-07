import { PricingSection } from "@/components/PricingSection";

// Fitness gym pricing plans
const fitnessPlans = [
  {
    name: "Basic",
    price: "29",
    yearlyPrice: "23",
    period: "month",
    features: [
      "24/7 gym access",
      "Basic equipment usage",
      "Locker room access",
      "Free WiFi",
      "Community support",
    ],
    description: "Perfect for beginners starting their fitness journey.",
    buttonText: "Start Free Trial",
    href: "/contact",
  },
  {
    name: "Premium",
    price: "59",
    yearlyPrice: "47",
    period: "month",
    features: [
      "Everything in Basic",
      "Swimming pool access",
      "Sauna & steam room",
      "Group fitness classes",
      "Personal trainer consultation",
      "Nutrition guidance",
      "Premium cardio equipment",
    ],
    description: "Ideal for serious fitness enthusiasts with full facility access.",
    buttonText: "Get Started",
    href: "/contact",
    isPopular: true,
  },
  {
    name: "Elite",
    price: "99",
    yearlyPrice: "79",
    period: "month",
    features: [
      "Everything in Premium",
      "Unlimited personal training",
      "Custom meal plans",
      "Massage therapy sessions",
      "Private training area access",
      "Concierge service",
      "Priority booking for facilities",
    ],
    description: "For those who want the ultimate fitness experience.",
    buttonText: "Contact Sales",
    href: "/contact",
  },
];

export default function Pricing() {
  return (
    <main className="min-h-screen">
      <PricingSection
        plans={fitnessPlans}
        title="Choose Your Fitness Plan"
        description="Select the perfect membership plan for your fitness goals and lifestyle."
      />
    </main>
  );
}