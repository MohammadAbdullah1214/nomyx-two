"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FitReviewForm from "./FitReviewForm";

export default function BookFitReviewClient() {
  return (
    <div className="fit-review-page font-sans">
      <section className="fit-review-section" id="book">
        <div className="custom-container">
          <div className="bgrid">
            {/* Left Sticky Intro Panel */}
            <aside className="bintro" aria-label="About the Infrastructure Fit Review">
              <span className="bpill">Infrastructure Fit Review</span>
              <h1 className="bintro-title">Book an Infrastructure Fit Review</h1>
              <p className="blede">
                Tell us about your organization and what you are evaluating. Then choose a time to
                meet the Nomyx team.
              </p>

              <ol className="bsteps">
                <li className="on">
                  <span className="bn">1</span>
                  <div>
                    <b>Share your context</b>
                    <span>A few details so the conversation starts where you are.</span>
                  </div>
                </li>
                <li>
                  <span className="bn">2</span>
                  <div>
                    <b>Choose a time</b>
                    <span>Pick a slot that works for you on the next screen.</span>
                  </div>
                </li>
                <li>
                  <span className="bn">3</span>
                  <div>
                    <b>Meet the team</b>
                    <span>Walk through your lifecycle, constraints and options.</span>
                  </div>
                </li>
              </ol>

              <p className="bq">
                Have a question first?{" "}
                <Link href="/contact-us" data-cta="book-page-contact">
                  Contact the team
                  <ArrowRight size={14} className="shrink-0" />
                </Link>
              </p>
            </aside>

            {/* Right Form Card */}
            <div className="fcard" id="cform">
              <h2 className="fcard-h">Your details</h2>
              <p className="fcard-s">
                Step 1 of 2. Fields marked <span className="req">*</span> are required.
              </p>

              <FitReviewForm />

              <p className="fnote">
                We use your details to prepare for your review. See our{" "}
                <Link href="/legal-documents/privacy-notice">Privacy Notice</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
