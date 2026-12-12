import type { Metadata } from "next";
import { CustomCursor, Footer, Navbar } from "@/app/home";
import { createPageMetadata } from "@/lib/metadata";
import "@/app/css/book-infrastructure-fit-review.css";
import BookFitReviewClient from "./BookFitReviewClient";

export const metadata: Metadata = createPageMetadata({
  title: "Book an Infrastructure Fit Review | Nomyx",
  description:
    "Book an Infrastructure Fit Review with Nomyx. Share a few details about your organization, then choose a time to meet the team.",
  pathname: "/book-infrastructure-fit-review",
});

export default function BookInfrastructureFitReviewPage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <CustomCursor />
      <Navbar variant="light" transparentInitially={true} hideBorder={true} />
      <main>
        <BookFitReviewClient />
      </main>
      <Footer />
    </div>
  );
}
