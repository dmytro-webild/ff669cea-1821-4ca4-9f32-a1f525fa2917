"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, CheckCircle, Feather, Maximize, Palette, Shield, Smile, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EPNeMwGYUIt2erZUqFAQ2Z9kcB/uploaded-1780076373320-pul62ybh.png"
      logoAlt="Matjar Almarwa Logo"
      brandName="Matjar Almarwa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Explore Our Elegant Collection"
      description="Discover exquisite Abayas, Hijabs, and modest fashion that blends tradition with modern style."
      tagAnimation="slide-up"
      buttonAnimation="blur-reveal"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-wearing-hijab_23-2149288973.jpg?_wi=1",
          imageAlt: "Elegant woman in a stylish abaya",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-fashionable-caucasian-female-pretty-white-suit-pants-posing-fashion-photoshoot_181624-57477.jpg?_wi=1",
          imageAlt: "Woman in a modern modest outfit",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-women-bag-stuff_93675-131548.jpg",
          imageAlt: "Collection of colorful hijabs and abayas",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-islamic-girl-lifestyle_23-2151064035.jpg",
          imageAlt: "Woman shopping for abayas in a boutique",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-expressing-body-language_23-2149617582.jpg",
          imageAlt: "Close-up of intricate abaya fabric",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-covering-her-face-with-veil-beach_23-2149460564.jpg",
          imageAlt: "Woman gracefully walking in a modest abaya",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="Our Story"
      tagAnimation="slide-up"
      title="Matjar Almarwa: Your Destination for Modest Fashion"
      buttonAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Premium Quality Fabrics",
          description: "We source only the finest materials, ensuring luxurious feel and lasting durability for every garment.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/lavender-colored-background-with-abstract-texture_23-2151396663.jpg",
            imageAlt: "High quality fabric texture",
          },
          items: [
            {
              icon: CheckCircle,
              text: "Soft & Breathable",
            },
            {
              icon: Shield,
              text: "Durable & Long-lasting",
            },
            {
              icon: Sparkles,
              text: "Luxurious Feel",
            },
          ],
          reverse: false,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EPNeMwGYUIt2erZUqFAQ2Z9kcB/uploaded-1780076373320-pul62ybh.png",
          imageAlt: "high quality fabric textile detail",
        },
        {
          title: "Exquisite Design & Craftsmanship",
          description: "Our collection features unique designs, intricate details, and flawless tailoring, reflecting true artistry.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/blond-female-steps-long-white-dress_613910-7648.jpg",
            imageAlt: "Fashion design sketch",
          },
          items: [
            {
              icon: Star,
              text: "Unique Aesthetics",
            },
            {
              icon: Award,
              text: "Flawless Tailoring",
            },
            {
              icon: Palette,
              text: "Timeless Elegance",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-wearing-hijab_23-2149288973.jpg?_wi=2",
          imageAlt: "high quality fabric textile detail",
        },
        {
          title: "Ultimate Comfort & Fit",
          description: "Each Abaya and Hijab is designed for maximum comfort and a flattering fit, allowing you to move with ease and confidence.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/gorgeous-adult-caucasian-blonde-silk-black-pajamas-uses-headphones-sits-balcony-day-leisure-lifestyle-beauty-concept_197531-31178.jpg",
            imageAlt: "Woman feeling comfortable in clothes",
          },
          items: [
            {
              icon: Feather,
              text: "Lightweight & Flowy",
            },
            {
              icon: Maximize,
              text: "Freedom of Movement",
            },
            {
              icon: Smile,
              text: "All-day Comfort",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-fashionable-caucasian-female-pretty-white-suit-pants-posing-fashion-photoshoot_181624-57477.jpg?_wi=2",
          imageAlt: "high quality fabric textile detail",
        },
      ]}
      title="Quality, Comfort & Style"
      description="Experience the difference with Matjar Almarwa. We prioritize craftsmanship, premium fabrics, and timeless designs to ensure every piece is perfect for you."
      tag="Why Choose Us"
      tagAnimation="slide-up"
      buttonAnimation="blur-reveal"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Classic Elegance Abaya",
          price: "550 DHS",
          variant: "Royal Blue",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-floral-design-fabric-smooth-blue-textile_23-2147921805.jpg",
          imageAlt: "Royal blue abaya",
        },
        {
          id: "p2",
          name: "Emerald Dream Abaya",
          price: "620 DHS",
          variant: "Emerald Green",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-wearing-hijab-isolated_23-2149208445.jpg",
          imageAlt: "Emerald green abaya",
        },
        {
          id: "p3",
          name: "Burgundy Chic Abaya",
          price: "490 DHS",
          variant: "Deep Burgundy",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-angry-young-girl-with-charming-smoky-eyes-jewelry-forehead-wearing-terracotta-hijab-decorated-with-sequins-she-is-posing-sideways-looking-away-dark-ba_639032-1127.jpg",
          imageAlt: "Burgundy abaya",
        },
        {
          id: "p4",
          name: "Desert Sands Abaya",
          price: "580 DHS",
          variant: "Warm Beige",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-walking-beach-side-view_23-2150100094.jpg",
          imageAlt: "Beige abaya",
        },
        {
          id: "p5",
          name: "Midnight Grace Abaya",
          price: "510 DHS",
          variant: "Classic Black",
          imageSrc: "http://img.b2bpic.net/free-photo/black-white-woman-holding-manila-shawl_23-2148235345.jpg",
          imageAlt: "Black abaya",
        },
        {
          id: "p6",
          name: "Lavender Bloom Hijab",
          price: "180 DHS",
          variant: "Soft Lavender",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-hat-lavender-field_624325-2952.jpg",
          imageAlt: "Lavender hijab",
        },
      ]}
      title="Latest Arrivals & Bestsellers"
      description="Browse our diverse collection of Abayas and Hijabs, perfect for every occasion. Find your unique style with Matjar Almarwa."
      tag="Our Collection"
      tagAnimation="slide-up"
      buttonAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Fatima Z.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-ice-cream-white-shirt_23-2148262894.jpg",
          imageAlt: "Fatima Z.",
        },
        {
          id: "t2",
          name: "Amina H.",
          imageSrc: "http://img.b2bpic.net/free-photo/internationals-people-standing-cafe-with-shopping-bags_1157-31458.jpg",
          imageAlt: "Amina H.",
        },
        {
          id: "t3",
          name: "Sara M.",
          imageSrc: "http://img.b2bpic.net/free-photo/women-having-conversation-distance_23-2148627147.jpg",
          imageAlt: "Sara M.",
        },
        {
          id: "t4",
          name: "Nour B.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-black-woman-running-small-business_23-2150171796.jpg",
          imageAlt: "Nour B.",
        },
        {
          id: "t5",
          name: "Leila K.",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-young-girlfriend-having-pleasant-conversation-via-phone-holding-smartphone-near-ear-talking_1258-229132.jpg",
          imageAlt: "Leila K.",
        },
        {
          id: "t6",
          name: "Hana S.",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-gorgeous-girl-clothing-store-boutique-casual-clothes-cap-against-mirror_627829-9082.jpg",
          imageAlt: "Hana S.",
        },
      ]}
      cardTitle="Our customers love us!"
      cardTag="Trusted Voices"
      buttonAnimation="blur-reveal"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What are your shipping options?",
          content: "We offer standard and express shipping options within Morocco. International shipping is available upon request.",
        },
        {
          id: "q2",
          title: "What is your return policy?",
          content: "We accept returns within 7 days of delivery, provided the items are unused and in their original packaging. Please contact customer service for more details.",
        },
        {
          id: "q3",
          title: "How can I find my size?",
          content: "Our size guide is available on each product page. We recommend measuring yourself and comparing with our chart for the best fit.",
        },
        {
          id: "q4",
          title: "Do you offer custom designs?",
          content: "Currently, we do not offer custom designs, but we frequently update our collection with new and unique styles.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Find quick answers to common questions about our products, shipping, and services."
      buttonAnimation="blur-reveal"
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Connect With Matjar Almarwa"
      description="Have a question or need assistance? Our team is here to help. Reach out to us anytime via our contact form or directly on WhatsApp (0646679989)."
      tagAnimation="slide-up"
      inputPlaceholder="Enter your email address"
      buttonText="Send Message"
      termsText="By sending a message, you agree to our privacy policy and terms of service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Abayas",
              href: "#products",
            },
            {
              label: "Hijabs",
              href: "#products",
            },
            {
              label: "New Arrivals",
              href: "#products",
            },
          ],
        },
        {
          title: "About",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Why Us",
              href: "#features",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Follow Us",
          items: [
            {
              label: "Instagram",
              href: "https://www.instagram.com/matjar_almarwa/",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/212646679989",
            },
          ],
        },
      ]}
      bottomLeftText="© 2023 Matjar Almarwa. All rights reserved."
      bottomRightText="Privacy Policy · Terms of Service"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
