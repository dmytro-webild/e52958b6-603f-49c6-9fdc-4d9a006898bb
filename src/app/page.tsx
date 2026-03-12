"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroSplitDualMedia from "@/components/sections/hero/HeroSplitDualMedia";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import FeatureCardTwelve from "@/components/sections/feature/FeatureCardTwelve";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import BlogCardThree from "@/components/sections/blog/BlogCardThree";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Briefcase, CheckCircle, Hammer, MapPin, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="mediumLargeSizeLargeTitles"
      background="none"
      cardStyle="layered-gradient"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="CA Contractors"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Services", id: "services" },
            { name: "Projects", id: "projects" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Call Now", href: "tel:0635164349" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Reliable Construction Services in Cape Town"
          description="Quality workmanship. Honest pricing. Trusted local contractors. We deliver construction excellence for homeowners and businesses across Cape Town and surrounding areas."
          tag="Professional Contractors"
          tagIcon={Hammer}
          background={{ variant: "plain" }}
          buttons={[
            { text: "Call Now", href: "tel:0635164349" },
            { text: "Request Quote", href: "#contact" }
          ]}
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-men-looking-tablet_23-2148921387.jpg",              imageAlt: "professional construction workers building site"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/manual-worker-grinding-metal-steel-objects-workshop-with-tools_1163-3130.jpg",              imageAlt: "completed home renovation project modern"
            }
          ]}
          rating={5}
          ratingText="5.0 ★ Rated by satisfied clients"
          mediaAnimation="slide-up"
          buttonAnimation="slide-up"
        />
      </div>

      <div id="trust" data-section="trust">
        <MetricCardOne
          title="Why CA Contractors"
          description="Trusted local contractor serving Cape Town with expertise and reliability"
          tag="Trust Indicators"
          metrics={[
            {
              id: "1",              value: "5",              title: "Star Rating",              description: "Consistently praised by clients",              icon: Star
            },
            {
              id: "2",              value: "15",              title: "Years",              description: "Experience in construction industry",              icon: Briefcase
            },
            {
              id: "3",              value: "500",              title: "Projects",              description: "Completed successfully in Cape Town",              icon: CheckCircle
            },
            {
              id: "4",              value: "100",              title: "% Local",              description: "Brackenfell-based serving Cape Town",              icon: MapPin
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwelve
          title="Our Construction Services"
          description="Comprehensive solutions for all your building and renovation needs"
          tag="Services"
          features={[
            {
              id: "renovations",              label: "Renovations",              title: "Home & Commercial Renovations",              items: ["Kitchen & bathroom updates", "Interior remodeling", "Modern upgrades", "Custom design solutions"],
              buttons: [{ text: "Learn More", href: "#services" }]
            },
            {
              id: "building",              label: "Building",              title: "New Construction",              items: ["Residential building", "Commercial projects", "Extensions & additions", "Quality craftsmanship"],
              buttons: [{ text: "Learn More", href: "#services" }]
            },
            {
              id: "maintenance",              label: "Maintenance",              title: "Property Maintenance",              items: ["Regular maintenance", "Repairs & fixes", "Preventive care", "Emergency services"],
              buttons: [{ text: "Learn More", href: "#services" }]
            },
            {
              id: "roofing",              label: "Roofing",              title: "Professional Roofing",              items: ["Roof installation", "Repairs & replacements", "Waterproofing", "Inspections"],
              buttons: [{ text: "Learn More", href: "#services" }]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Why Choose" },
            { type: "image", src: "http://img.b2bpic.net/free-vector/ga-monogram-logo-design-template_23-2151226762.jpg", alt: "CA Contractors Logo" },
            { type: "text", content: "Contractors" }
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Get Your Free Quote", href: "#contact" },
            { text: "Call 063 516 4349", href: "tel:0635164349" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="projects" data-section="projects">
        <BlogCardThree
          title="Recent Projects"
          description="View our latest construction and renovation work across Cape Town"
          tag="Portfolio"
          blogs={[
            {
              id: "1",              category: "Residential",              title: "Modern Family Home Renovation",              excerpt: "Complete kitchen and living area transformation for a Brackenfell family",              imageSrc: "http://img.b2bpic.net/free-photo/woman-talking-phone-modern-office_23-2147668769.jpg",              imageAlt: "modern kitchen renovation transformed home",              authorName: "CA Contractors",              authorAvatar: "http://img.b2bpic.net/free-photo/happy-corporate-manager-shaking-hands-with-black-worker-after-staff-meeting-factory_637285-4782.jpg",              date: "Jan 2025"
            },
            {
              id: "2",              category: "Commercial",              title: "Office Building Extension",              excerpt: "Professional commercial expansion project completed on schedule",              imageSrc: "http://img.b2bpic.net/free-photo/couple-business-colleagues-partners-starting-meeting-conference-room-standing-table-using-laptop-together-wide-shot-business-communication-concept_74855-11645.jpg",              imageAlt: "commercial office building expansion construction",              authorName: "CA Contractors",              authorAvatar: "http://img.b2bpic.net/free-photo/happy-corporate-manager-shaking-hands-with-black-worker-after-staff-meeting-factory_637285-4782.jpg",              date: "Dec 2024"
            },
            {
              id: "3",              category: "Renovation",              title: "Complete Property Restoration",              excerpt: "Heritage property updated while maintaining original character",              imageSrc: "http://img.b2bpic.net/free-photo/man-working-mdf-boards-warehouse_23-2149384862.jpg",              imageAlt: "heritage property restoration renovation project",              authorName: "CA Contractors",              authorAvatar: "http://img.b2bpic.net/free-photo/happy-corporate-manager-shaking-hands-with-black-worker-after-staff-meeting-factory_637285-4782.jpg",              date: "Nov 2024"
            },
            {
              id: "4",              category: "Roofing",              title: "Residential Roof Replacement",              excerpt: "Professional roof installation with quality materials and workmanship",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-with-earphones_23-2149343656.jpg",              imageAlt: "residential roof installation professional",              authorName: "CA Contractors",              authorAvatar: "http://img.b2bpic.net/free-photo/happy-corporate-manager-shaking-hands-with-black-worker-after-staff-meeting-factory_637285-4782.jpg",              date: "Oct 2024"
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Customer Reviews"
          description="Real feedback from satisfied homeowners and business owners"
          tag="Testimonials"
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              role: "Homeowner",              testimonial: "Professional service and great workmanship. CA Contractors completed our renovation on time and within budget. Highly recommend!",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",              imageAlt: "happy female homeowner portrait professional"
            },
            {
              id: "2",              name: "Michael Chen",              role: "Business Owner",              testimonial: "The team transformed our office space. Their attention to detail and communication throughout was outstanding. Best contractors in Cape Town.",              imageSrc: "http://img.b2bpic.net/free-photo/japanese-business-concept-with-business-person_23-2149268026.jpg",              imageAlt: "confident asian businessman professional portrait"
            },
            {
              id: "3",              name: "Emily Rodriguez",              role: "Property Manager",              testimonial: "CA Contractors has handled multiple projects for our properties. Reliable, professional, and always deliver quality results. Our go-to contractor.",              imageSrc: "http://img.b2bpic.net/free-photo/happy-smiling-businesswoman-looking-camera-with-arms-crossed-portrait_1163-4337.jpg",              imageAlt: "professional woman property manager portrait"
            },
            {
              id: "4",              name: "David Kim",              role: "Homeowner",              testimonial: "From initial quote to project completion, the experience was smooth and professional. They really care about customer satisfaction. Five stars!",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-sexy-smiling-handsome-fashion-businessman-model-dressed-elegant-blue-suit-posing-street-background-metrosexual_158538-10421.jpg",              imageAlt: "happy male customer portrait satisfied"
            },
            {
              id: "5",              name: "Lisa Thompson",              role: "Architect",              testimonial: "I recommend CA Contractors to all my clients. Their team brings designs to life with precision and quality. Consistent excellence every time.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-with-glasses_23-2148415937.jpg",              imageAlt: "professional female architect designer portrait"
            },
            {
              id: "6",              name: "James Peterson",              role: "Property Developer",              testimonial: "Partnered with CA Contractors on multiple developments. Reliable, professional, and always deliver on their promises. Highly trusted partner.",              imageSrc: "http://img.b2bpic.net/free-photo/man-standing-front-building-holding-mobile-phone-hand-talking-loudspeaker_23-2147972812.jpg",              imageAlt: "male property developer professional portrait"
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get Your Free Quote Today"
          description="Tell us about your project and we'll provide a detailed, honest quote. No hidden fees. Fast response times."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "service", type: "text", placeholder: "Service Needed (e.g., Renovation, Roofing)", required: true }
          ]}
          textarea={{
            name: "description",            placeholder: "Describe your project in detail...",            rows: 5,
            required: true
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-young-colleagues-having-meeting_23-2149060230.jpg"
          imageAlt="professional contractor team ready to help"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Submit Quote Request"
        />
      </div>

      <div id="cta-strip" data-section="cta-strip">
        <SocialProofOne
          title="Need a Reliable Contractor Today?"
          description="Don't wait. Get in touch now for fast quotes and professional service."
          tag="Call Now"
          names={["Expert Team", "Quality Guaranteed", "Fast Response", "Fair Pricing", "5-Star Rated", "Local Cape Town", "Trusted Partner", "Professional Service"]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            { text: "Call 063 516 4349", href: "tel:0635164349" },
            { text: "Request Quote", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          showCard={true}
          speed={40}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Services", href: "#services" },
                { label: "Projects", href: "#projects" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Quick Links",              items: [
                { label: "Get a Quote", href: "#contact" },
                { label: "Call Now", href: "tel:0635164349" },
                { label: "WhatsApp", href: "https://wa.me/27635164349" },
                { label: "Testimonials", href: "#testimonials" }
              ]
            },
            {
              title: "Contact Info",              items: [
                { label: "Phone: 063 516 4349", href: "tel:0635164349" },
                { label: "Brackenfell, Cape Town", href: "https://maps.google.com/?q=Brackenfell+Cape+Town" },
                { label: "Open until 5:30 PM", href: "#" },
                { label: "info@cacontractors.co.za", href: "mailto:info@cacontractors.co.za" }
              ]
            }
          ]}
          copyrightText="© 2025 CA Contractors (Pty) Ltd | All rights reserved"
        />
      </div>
    </ThemeProvider>
  );
}