import { buildMetadata } from "@/lib/seo";
import { TESTIMONIES } from "@/utils/const";
import { notFound } from "next/navigation";

export const metadata = buildMetadata({
     title: "Client Testimonials",
     description:
          "Hear from families and individuals who worked with Bildove Financial Services.",
     path: "/testimonials",
});

// No real testimonials yet → the page does not exist (404) instead of
// showing an empty or placeholder page.
export default function TestimonialsLayout({
     children,
}: {
     children: React.ReactNode;
}) {
     if (!TESTIMONIES.length) notFound();
     return children;
}
