"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "About",
          id: "#about",
        },
      ]}
      brandName="NexAI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Scale Intelligence. Accelerate Growth."
      description="Unlock the full potential of your business with our enterprise-grade AI platform. Build, deploy, and scale intelligent systems in minutes."
      testimonials={[
        {
          name: "Alex Rivera",
          handle: "@alexr",
          testimonial: "NexAI completely transformed our data workflow. Incredible performance.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/portrait-of-a-confident-software-enginee-1774623021610-e6b543c4.png?_wi=1",
        },
        {
          name: "Sarah Chen",
          handle: "@sarahc",
          testimonial: "The most intuitive platform for developers I've ever used. Essential tool.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/portrait-of-a-female-product-designer-pr-1774623019958-22152633.png",
        },
        {
          name: "Marcus Thorne",
          handle: "@mthorne",
          testimonial: "A breakthrough in AI deployment speeds. Exceptional quality.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/portrait-of-a-smiling-cto-professional-t-1774623019051-a6515598.png",
        },
        {
          name: "Elena Voss",
          handle: "@elena_v",
          testimonial: "Reliability and scale have never looked this good. Highly recommend.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/portrait-of-a-lead-researcher-serious-in-1774623019388-ab2263da.png",
        },
        {
          name: "Julian King",
          handle: "@jking",
          testimonial: "The analytics engine is years ahead of the competition.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/portrait-of-a-confident-software-enginee-1774623021610-e6b543c4.png?_wi=2",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/futuristic-ai-dashboard-interface-with-n-1774623020261-98828d51.png"
      videoSrc="https://www.w3schools.com/howto/mov_bbb.mp4?_wi=1"
      buttons={[
        {
          text: "Get Started",
          href: "#",
        },
        {
          text: "View Demo",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="The Future of AI, Delivered Today"
      description="We are a team of researchers and engineers committed to building tools that empower developers. Our AI engine is designed for scale, speed, and seamless integration."
      bulletPoints={[
        {
          title: "Rapid Deployment",
          description: "Push models to production with a single command.",
        },
        {
          title: "Enterprise Scale",
          description: "Processing billions of data points with millisecond latency.",
        },
        {
          title: "Secure Architecture",
          description: "Built for security-first enterprise environments.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/clean-software-engineer-workspace-with-m-1774623022909-7e830eda.png"
      mediaAnimation="slide-up"
      videoSrc="https://www.w3schools.com/howto/mov_bbb.mp4?_wi=2"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          title: "Automated Insights",
          description: "Real-time AI diagnostic tools for deep business insights.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/iconic-representation-of-data-processing-1774623020004-36250d8d.png",
        },
        {
          id: 2,
          title: "Dynamic Routing",
          description: "Intelligent task distribution for complex workflows.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/iconic-representation-of-automated-intel-1774623019661-a9df2a8d.png",
        },
        {
          id: 3,
          title: "Predictive Analytics",
          description: "Data forecasting built on advanced machine learning.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/iconic-representation-of-analytics-insig-1774623019487-4b0bff65.png",
        },
      ]}
      title="Unmatched Capability"
      description="Core modules designed to drive efficiency across every layer of your business."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "@sarahj",
          testimonial: "NexAI is a game changer for our operations.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/dark-abstract-tech-pattern-glassmorphism-1774623021829-65d2cfc0.png?_wi=1",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "@mchen",
          testimonial: "Best in class support and platform stability.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/dark-abstract-tech-pattern-glassmorphism-1774623020194-a1a3ff98.png",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "@erod",
          testimonial: "Scaling was seamless. Highly recommended.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/dark-abstract-tech-pattern-glassmorphism-1774623019367-f93055bf.png",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "@dkim",
          testimonial: "The AI integration was flawless.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/dark-abstract-tech-pattern-glassmorphism-1774623019241-5137d43f.png",
        },
        {
          id: "5",
          name: "Sofia Bell",
          handle: "@sbell",
          testimonial: "Unparalleled performance under load.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BX6ALiVndA7CQXfxn1g5AVae8R/dark-abstract-tech-pattern-glassmorphism-1774623021829-65d2cfc0.png?_wi=2",
        },
      ]}
      title="Trusted by Innovators"
      description="Hear from companies leading the charge in their respective industries."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          name: "Developer",
          price: "$49",
          buttons: [
            {
              text: "Get Started",
            },
          ],
          features: [
            "10 API Calls/sec",
            "Basic Support",
            "Shared Infrastructure",
          ],
        },
        {
          id: "pro",
          name: "Enterprise",
          price: "$299",
          buttons: [
            {
              text: "Contact Sales",
            },
          ],
          features: [
            "Unlimited Calls",
            "24/7 Priority Support",
            "Dedicated Infrastructure",
          ],
        },
        {
          id: "team",
          name: "Team",
          price: "$149",
          buttons: [
            {
              text: "Start Trial",
            },
          ],
          features: [
            "50 API Calls/sec",
            "Priority Support",
            "Shared Infrastructure",
          ],
        },
      ]}
      title="Transparent Pricing"
      description="Choose the plan that fits your growth trajectory."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "How do I get started?",
          content: "Sign up for a developer account and follow our quick-start guide.",
        },
        {
          id: "2",
          title: "Is my data secure?",
          content: "Security is our top priority. We use industry-standard encryption for all data.",
        },
        {
          id: "3",
          title: "Can I upgrade anytime?",
          content: "Yes, you can scale your plan at any time through the dashboard.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="NexAI"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
