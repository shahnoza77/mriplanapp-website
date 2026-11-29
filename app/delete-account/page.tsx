import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/delete-account",
  "Delete Your MRI Plan Account",
  "Learn how to delete your MRI Plan account in the app or request deletion by email, which data is deleted, and how subscriptions are handled.",
);

export default function DeleteAccountPage() {
  return (
    <section className="page-hero">
      <div className="container legal-content account-deletion-content">
        <Breadcrumbs path="/delete-account" current="Delete Account" />
        <h1>Delete Your MRI Plan Account</h1>
        <p>
          MRI Plan users can delete their account and associated app data at any time, except for the limited
          information described under “Information that may remain.”
        </p>

        <h2>Delete your account in the app</h2>
        <ol>
          <li>Open MRI Plan and sign in.</li>
          <li>Go to Profile.</li>
          <li>Open Account Settings.</li>
          <li>Select Delete Account.</li>
          <li>
            Follow the confirmation steps. For your security, you will be asked to confirm your password, or to sign in
            again with Apple or Google.
          </li>
        </ol>
        <p>Deleting the MRI Plan app from your device does not delete your account.</p>

        <h2>Request deletion by email</h2>
        <p>
          If you cannot access the app, email <a href={`mailto:${site.email}`}>{site.email}</a> from the email
          address associated with your MRI Plan account.
        </p>
        <p>Use the subject line: “Delete My MRI Plan Account.”</p>
        <p>We may ask you to verify that you own the account. Never send your password.</p>
        <p>
          Support reports sent while you were signed out are not linked to an account. You can still ask us to delete
          them by describing the report, for example its date and title.
        </p>

        <h2>Data deleted with your account</h2>
        <p>
          When account deletion is completed, MRI Plan deletes the following account information and app data
          associated with that account:
        </p>
        <ul>
          <li>Account and profile information, and sign-in sessions</li>
          <li>Saved learning progress, practice history, and completed exercises stored with the account</li>
          <li>App preferences and settings associated with the account</li>
          <li>Registered device records</li>
          <li>Support screenshots and other files stored with the account</li>
        </ul>
        <p>If you signed in with Apple, MRI Plan also asks Apple to revoke the app’s access to your Apple account.</p>

        <h2>Information that may remain</h2>
        <ul>
          <li>
            <strong>Subscription and transaction records:</strong> these are processed by the Apple App Store or Google
            Play and may be retained by those services according to their policies.
          </li>
          <li>
            <strong>Support reports:</strong> the text of a support report may remain, including anything you wrote in
            the report, along with the related exam, protocol, or plane and technical details (app version, device model,
            and operating system version), after its account ID, email address, and screenshot link are removed.
          </li>
          <li>
            <strong>Support correspondence:</strong> reports delivered to our support inbox, including attached
            screenshot copies, website contact messages, and emails you exchanged with us remain there until deleted. You
            can ask us to delete them.
          </li>
          <li>
            <strong>Audit records:</strong> these may remain with their account reference removed.
          </li>
          <li>
            <strong>Deletion and identity records:</strong> MRI Plan keeps a record of the account deletion. It may also
            keep one-way, keyed fingerprints of the email address, Apple account, or Google account used to sign in; these
            cannot be converted back into the original information. These records let us verify subscription ownership if
            you return with the same sign-in, and prevent another account from claiming your subscription. The related
            subscription customer record may remain with RevenueCat, the subscription service used by MRI Plan, for this
            purpose.
          </li>
          <li>
            <strong>Backups and logs:</strong> copies may remain in our service providers’ backups and technical logs
            until they expire under those providers’ schedules.
          </li>
          <li>
            <strong>On your device:</strong> settings and saved planning positions stored only on your device remain
            until you remove the app. On iPhone and iPad, the app’s device identifier may remain in the device’s secure
            storage even after the app is removed.
          </li>
        </ul>

        <h2>Subscriptions</h2>
        <p>
          <strong>Deleting an MRI Plan account does not automatically cancel an active subscription.</strong>{" "}
          Manage or cancel your subscription separately:
        </p>
        <ul>
          <li>iPhone and iPad: Settings → your name → Subscriptions</li>
          <li>Android: Google Play → Profile → Payments &amp; subscriptions → Subscriptions</li>
        </ul>

        <h2>Medical information</h2>
        <p>
          MRI Plan is an educational simulator. It is not designed or intended to collect patient records, medical
          records, or Protected Health Information, and users must not submit them.
        </p>

        <h2>More information</h2>
        <p>
          See our <Link href="/privacy-policy">Privacy Policy</Link> for details.
        </p>

        <h2>Need help?</h2>
        <p>Contact <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </section>
  );
}
