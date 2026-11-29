import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/data/content";

// Set to the actual publication date when this page is deployed.
const LAST_UPDATED = "November 29, 2026";

const APPLE_STANDARD_EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export const metadata: Metadata = {
  ...pageMetadata(
    "/terms",
    "Terms of Service",
    "MRI Plan's Terms of Service covering educational purpose, clinical responsibility, accounts, subscriptions, liability, and intellectual property.",
  ),
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <section className="page-hero">
      <div className="container legal-content">
        <Breadcrumbs path="/terms" current="Terms of Service" />
        <h1>Terms of Service</h1>
        <p className="legal-meta">
          <strong>Last Updated:</strong> {LAST_UPDATED}
        </p>

        <p>Welcome to MRI Plan.</p>
        <p>
          These Terms of Service are an agreement between you and MRI Plan, which is operated by an independent developer
          based in California, United States (“MRI Plan”, “we”, “us”). By using MRI Plan, you agree to these Terms. If you
          do not agree, please do not use MRI Plan.
        </p>
        <p>
          MRI Plan is an educational application designed to help MRI students and MRI technologists develop MRI planning
          skills through interactive learning and practice.
        </p>

        <h2>Educational purpose</h2>
        <p>
          MRI Plan is intended solely for educational and training purposes. The application teaches fundamental
          principles of MRI planning and does not replace formal education, clinical training, institutional protocols,
          manufacturer guidelines, or professional clinical judgment.
        </p>

        <h2>Clinical responsibility</h2>
        <p>
          MRI protocols, slice prescriptions, planning techniques, and examination requirements may vary between
          hospitals, imaging centers, MRI vendors, software versions, and individual clinical situations.
        </p>
        <p>
          Users are solely responsible for following the policies, protocols, supervision requirements, and clinical
          standards of their educational institution and workplace.
        </p>
        <p>MRI Plan should never be used as the sole basis for patient care, diagnosis, treatment, or clinical decision-making.</p>

        <h2>Eligibility</h2>
        <p>You must be at least 18 years old to use MRI Plan.</p>

        <h2>Your account</h2>
        <ul>
          <li>You are responsible for keeping your sign-in details secure and for activity under your account.</li>
          <li>Please provide accurate information and keep your email address up to date.</li>
          <li>
            Each account can be active on up to two devices at a time. You can replace a device in Profile → Account
            Settings → Manage Devices.
          </li>
          <li>Accounts are for individual use and should not be shared.</li>
        </ul>

        <h2>MRI Plan Pro subscriptions</h2>
        <ul>
          <li>
            Some content requires an MRI Plan Pro subscription. Monthly and annual plans are offered at the prices shown in
            the app.
          </li>
          <li>
            Subscriptions are purchased and billed through the Apple App Store or Google Play, and renew automatically
            until you cancel.
          </li>
          <li>
            You can cancel at any time in your Apple ID subscription settings or in Google Play. Cancellation takes effect
            at the end of the current billing period.
          </li>
          <li>Refunds are handled by Apple or Google under their policies.</li>
          <li>
            A subscription belongs to the MRI Plan account that purchased it. Restoring purchases on another MRI Plan
            account does not transfer it.
          </li>
          <li>Deleting your MRI Plan account does not cancel your subscription.</li>
          <li>
            Your purchase is also subject to the terms of the Apple App Store or Google Play. If you download MRI Plan from
            the Apple App Store, Apple’s standard{" "}
            <a href={APPLE_STANDARD_EULA}>Licensed Application End User License Agreement</a> also applies to your use of
            the app.
          </li>
        </ul>

        <h2>Support submissions</h2>
        <ul>
          <li>
            Do not include patient information or other confidential information in support reports, screenshots, or
            messages. MRI Plan is not designed to receive it.
          </li>
          <li>You allow MRI Plan to use your submission to respond to you and to fix and improve the app.</li>
        </ul>

        <h2>Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>copy, redistribute, or resell MRI Plan content;</li>
          <li>attempt to bypass subscription, device-limit, or security features;</li>
          <li>interfere with the app or its servers;</li>
          <li>use MRI Plan for any unlawful purpose.</li>
        </ul>
        <p>We may suspend or close accounts that break these Terms.</p>

        <h2>Privacy</h2>
        <p>
          Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we collect and use information. Information
          about deleting your account is on our <Link href="/delete-account">Account Deletion page</Link>.
        </p>

        <h2>Disclaimer of liability</h2>
        <p>
          MRI Plan is not responsible for any clinical decisions, patient care, examination outcomes, or damages arising
          from the use or misuse of this application.
        </p>
        <p>
          To the extent permitted by law, MRI Plan is provided “as is” and “as available”, without warranties of any kind,
          and MRI Plan is not liable for indirect, incidental, or consequential damages. Nothing in these Terms limits
          rights you have under laws that cannot be waived.
        </p>

        <h2>Intellectual property</h2>
        <p>
          All content within MRI Plan, including text, graphics, educational materials, images, software, application
          design, logos, and source code, is protected by applicable intellectual property and copyright laws.
        </p>

        <h2>Governing law</h2>
        <p>
          These Terms are governed by the laws of the State of California, United States, without regard to its
          conflict-of-law rules. This does not take away any protection you have under mandatory consumer protection laws
          where you live.
        </p>

        <h2>Future updates</h2>
        <p>
          MRI Plan may be updated periodically with new educational content, features, or improvements. These Terms of
          Service may also be revised from time to time. We will post the updated version on this page and change the
          “Last Updated” date.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>
          Website: <a href={site.url}>{site.url.replace("https://", "")}</a>
        </p>
      </div>
    </section>
  );
}
