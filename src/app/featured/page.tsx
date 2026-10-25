import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import FeaturedVideoShowcase from "@/components/featured-video-showcase";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Featured Website Walkthrough | Edwin Odhiambo",
  description: "Watch the featured Adhis Beauty Inn website walkthrough.",
};

export default function FeaturedPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="section-pad" tabIndex={-1}>
        <div className="section-wrap featured-page">
          <p className="hero-eyebrow">Next · Featured video</p>
          <h1 className="featured-page-title">A closer look at the experience.</h1>
          <FeaturedVideoShowcase />
          <div className="project-detail-actions">
            <Link className="button button-outline" href="/#home">Back to the photo</Link>
            <Link className="button button-dark" href="/#work">Browse project areas</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
