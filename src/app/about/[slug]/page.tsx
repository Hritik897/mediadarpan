import React from "react";
import { PageShell } from "@/components/PageShell";

const ABOUT_PAGES: Record<string, { title: string; paragraphs: string[] }> = {
  "about-the-post": {
    title: "ABOUT THE INTERNATIONAL POST",
    paragraphs: [
      "Founded in February 1993, THE INTERNATIONAL POST is Nepal's largest-selling English-language daily broadsheet published by Kantipur Publications Pvt. Ltd.",
      "Guided by its founding motto, 'Without Fear or Favour', the Post delivers independent journalism, investigative reporting, incisive commentary, and cultural coverage from across Nepal and the Nepali diaspora.",
    ],
  },
  masthead: {
    title: "MASTHEAD",
    paragraphs: [
      "Published daily from Kathmandu, Nepal by Kantipur Publications Pvt. Ltd., Central Business Park, Thapathali.",
      "Our newsroom comprises national, political, economic, diplomatic, sports, and arts desks alongside regional correspondents across all seven provinces.",
    ],
  },
  "editorial-standards": {
    title: "EDITORIAL STANDARDS & INTEGRITY",
    paragraphs: [
      "THE INTERNATIONAL POST is committed to accuracy, fairness, independence, and transparent accountability to readers.",
      "All factual errors identified after publication are promptly corrected and noted transparently on our Corrections page.",
    ],
  },
  "workplace-harassment-policy": {
    title: "WORKPLACE HARASSMENT POLICY",
    paragraphs: [
      "Kantipur Publications maintains zero tolerance for workplace harassment, discrimination, or intimidation across newsrooms, bureaus, and corporate offices.",
    ],
  },
  "privacy-policy": {
    title: "PRIVACY POLICY",
    paragraphs: [
      "THE INTERNATIONAL POST respects reader privacy and handles newsletter, subscription, and analytics data in accordance with applicable Nepalese data protection principles.",
    ],
  },
  "home-delivery": {
    title: "HOME DELIVERY",
    paragraphs: [
      "Subscribe to receive the print broadsheet of THE INTERNATIONAL POST at your doorstep every morning across Kathmandu Valley and major provincial cities.",
    ],
  },
  "write-for-the-post": {
    title: "WRITE FOR THE POST",
    paragraphs: [
      "We welcome original op-ed submissions (700–850 words) on public policy, society, economy, and culture in Nepal. Submissions should be exclusive to THE INTERNATIONAL POST.",
    ],
  },
  "letters-to-the-editor": {
    title: "LETTERS TO THE EDITOR",
    paragraphs: [
      "Readers may send concise letters (under 250 words) commenting on recent Post articles or current affairs, including full name and city of residence.",
    ],
  },
  advertise: {
    title: "ADVERTISE IN THE POST",
    paragraphs: [
      "Reach decision-makers, professionals, and international readers through print broadsheet placements, ePaper sponsorships, and digital display campaigns on kathmandupost.com.",
    ],
  },
  "work-for-the-post": {
    title: "WORK FOR THE POST",
    paragraphs: [
      "Explore editorial fellowships, reporting openings, and digital media careers at THE INTERNATIONAL POST.",
    ],
  },
  "send-us-a-tip": {
    title: "SEND US A TIP",
    paragraphs: [
      "Have a news lead or public-interest document to share with our investigations desk? Reach out securely to the editorial newsroom.",
    ],
  },
  corrections: {
    title: "CORRECTIONS",
    paragraphs: [
      "THE INTERNATIONAL POST promptly corrects factual inaccuracies brought to the attention of our editorial desk.",
    ],
  },
  "sister-publications": {
    title: "OUR SISTER PUBLICATIONS",
    paragraphs: [
      "THE INTERNATIONAL POST is part of the Kantipur Media Group alongside Kantipur Daily (eKantipur), Saptahik, Nepal Magazine, Nari, Radio Kantipur, and Kantipur Television.",
    ],
  },
};

export default async function AboutDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = ABOUT_PAGES[slug] || {
    title: slug.replace(/-/g, " ").toUpperCase(),
    paragraphs: [
      "Information page for THE INTERNATIONAL POST — Nepal's leading English daily.",
    ],
  };

  return (
    <PageShell>
      <section className="kp-container pt-[26px] pb-[40px] max-w-[820px]">
        <h1 className="title--line__red">{page.title}</h1>
        <div className="space-y-4 font-serif text-[16.5px] leading-[1.7] text-[#222222]">
          {page.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
