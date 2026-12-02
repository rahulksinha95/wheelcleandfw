import type { Metadata } from "next";
import AboutContent from "@/components/about-content";

export const metadata: Metadata = {
  title: "About WheelCleanDFW",
  description:
    "Learn about WheelCleanDFW — mobile wheelchair and mobility equipment cleaning service in Dallas/Fort Worth.",
};

export default function AboutPage() {
  return <AboutContent />;
}
