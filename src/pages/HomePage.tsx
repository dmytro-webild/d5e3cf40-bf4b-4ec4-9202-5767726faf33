import HeroDrift from "@/components/sections/hero/HeroDrift";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import ProcessFillSteps from "@/components/sections/features/ProcessFillSteps";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Tynerwebdesign"
        label="Loading interactive preview..."
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Websites That Work For You"
          description="We build custom, mobile-first websites for local businesses nationwide. See a complete preview of your site before you spend a dime."
          tags={[
            "Mobile-First Design",
            "Free Site Preview",
            "Built For Calls"
          ]}
          primaryButton={{
            text: "Get Free Preview",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Why us"
          title="Built for calls, not just compliments"
          items={[
            {
              title: "Looks premium",
              description: "Match the actual quality of your real-world work.",
              imageSrc: "https://img.b2bpic.net/free-photo/teamworking-technicians-data-center-using-mockup-notebook_482257-117858.jpg",
              imageAlt: "Teamworking technicians in data center using mockup notebook",
              href: "#contact",
              linkText: "Get a preview"
            },
            {
              title: "Works on every phone",
              description: "Loads instantly and fits any screen your customers use.",
              imageSrc: "https://img.b2bpic.net/free-photo/desk-office-with-objects_23-2147982295.jpg",
              imageAlt: "Desk office with objects",
              href: "#contact",
              linkText: "Get a preview"
            },
            {
              title: "Gets you calls",
              description: "Clear call-to-actions turn readers into paying clients.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-successful-businesswoman-smiling-speaking-phone-office_176420-968.jpg",
              imageAlt: "Young beautiful successful businesswoman smiling, speaking on phone, over office",
              href: "#contact",
              linkText: "Get a preview"
            }
          ]}
          linkText="Get a free preview"
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Everything your shop needs"
          description="We handle every detail from interactive 3D elements to one-tap calls and local search optimization."
          note="Custom design for local businesses nationwide."
          hint="Explore 3D visual"
          touchHint="Drag to inspect"
          primaryButton={{
            text: "Get Free Preview",
            href: "#contact"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="Free Preview"
          title="Risk-free web options for local businesses"
          items={[
            {
              title: "Free Preview",
              price: "Risk-Free",
              period: "to start",
              description: "Full mobile homepage mockup tailored to your service business with no risk.",
              features: [
                "Custom mobile design concept",
                "Tap-to-call and form setup",
                "Zero upfront commitment"
              ],
              button: {
                text: "Get Free Preview",
                href: "#contact"
              }
            },
            {
              title: "Custom Website",
              price: "Custom",
              period: "one-time build",
              description: "Complete multi-page site designed specifically for your brand and local customers.",
              features: [
                "Multi-page custom layout",
                "Local SEO optimization",
                "Fast loading performance",
                "Click-to-call integration"
              ],
              button: {
                text: "Request Preview",
                href: "#contact"
              }
            },
            {
              title: "Launch & Care",
              price: "Custom",
              period: "monthly care",
              description: "Reliable website management, domain updates, and ongoing technical support.",
              features: [
                "Managed web hosting",
                "Routine layout updates",
                "Security and backups"
              ],
              button: {
                text: "Talk to Us",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Recent work"
          title="We craft mobile-first custom websites designed specifically for local service providers and independent shops to help them convert visitors into phone calls."
          items={[
            {
              title: "Local Trades",
              description: "Mobile-first websites tailored for plumbing, electrical, and HVAC contractors to turn local search traffic into booked service calls."
            },
            {
              title: "Storefront Sites",
              description: "Interactive layouts built for retail shops and local studios seeking a high-converting digital storefront with click-to-call integration."
            },
            {
              title: "Local Services",
              description: "Clean, quick-loading custom web designs engineered for local professional services, consultants, and independent contractors nationwide."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/portrait-years-woman-studies-online-watches-course-internet-works-laptop-from-her-home_1258-199651.jpg"
          imageAlt="Portrait of years woman studies online watches course in internet works on laptop from her home"
          imageCaption="custom design studio"
        />
      </div>

      <div id="process" data-webild-section="ProcessFillSteps" data-webild-section-id="ProcessFillSteps-1" data-section="process">
        <ProcessFillSteps
          tag="Our Process"
          title="See your site before you commit"
          items={[
            {
              title: "Learn & plan",
              description: "We learn about your local business, your services, and what makes your customers call."
            },
            {
              title: "Build preview",
              description: "We construct a custom, mobile-first website preview with zero obligation to buy."
            },
            {
              title: "Review design",
              description: "You explore the interactive preview on your phone and request any adjustments."
            },
            {
              title: "Launch site",
              description: "Once approved, we publish your modern custom website and provide continuous support."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Client Feedback"
          title="What local business owners say"
          items={[
            {
              quote: "[Client Feedback Placeholder] Seeing our custom mobile layout on a live link before paying anything made the decision effortless.",
              name: "Chloe Hayes",
              role: "Local Bakery Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-female-outdoors-working-computer_23-2148348916.jpg",
              imageAlt: "High angle female outdoors working on computer"
            },
            {
              quote: "[Client Feedback Placeholder] The tap-to-call buttons and fast loading time immediately brought in more direct phone calls.",
              name: "Owen Bennett",
              role: "HVAC Contractor",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-businessman-using-laptop-his-workplace_23-2148164250.jpg",
              imageAlt: "Portrait of handsome businessman using laptop at his workplace"
            },
            {
              quote: "[Client Feedback Placeholder] Having our actual services in the live 3D preview showed us exactly how the site would perform.",
              name: "Katie Hughes",
              role: "Fitness Studio Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-posing_1303-3784.jpg",
              imageAlt: "Woman posing"
            },
            {
              quote: "[Client Feedback Placeholder] Our old website was impossible to read on phones. Seeing the fast mobile preview was game-changing.",
              name: "Connor Sullivan",
              role: "Auto Shop Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-man-using-digital-tablet_23-2148164530.jpg",
              imageAlt: "Portrait of a young man using digital tablet"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Before you request a preview"
          items={[
            {
              title: "How long does a site take?",
              description: "Most custom previews are ready in just a few days, followed by a fast final launch."
            },
            {
              title: "Who owns the website?",
              description: "You own 100% of your website code, domain, and content once launched."
            },
            {
              title: "Do I need technical skills?",
              description: "None at all. We handle hosting, setup, updates, and technical maintenance."
            },
            {
              title: "How do I get updates?",
              description: "Just send us an email or call 850-324-1934 whenever you need text or photo edits."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Get your free preview"
          namePlaceholder="Your name"
          emailPlaceholder="Your email"
          buttonText="Get Free Preview"
          successText="Thanks! We will prepare your custom preview shortly."
          errorText="Please enter a valid email so we can reach you."
          sendingText="Sending..."
          sendErrorText="Sending failed. Please try again or call us."
        />
      </div>
    </>
  );
}
