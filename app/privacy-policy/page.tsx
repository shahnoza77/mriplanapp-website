import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/data/content";

// Set to the actual publication date when this page is deployed.
const LAST_UPDATED = "November 29, 2026";

export const metadata: Metadata = {
  ...pageMetadata(
    "/privacy-policy",
    "Privacy Policy",
    "MRI Plan's Privacy Policy: information collected by the app and website, push notifications, service providers, retention, account deletion, and your privacy choices.",
  ),
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="page-hero">
      <div className="container legal-content">
        <Breadcrumbs path="/privacy-policy" current="Privacy Policy" />
        <h1>Privacy Policy</h1>
        <p className="legal-meta">
          <strong>Last Updated:</strong> {LAST_UPDATED}
        </p>

        <p>
          This Privacy Policy explains what information MRI Plan collects through its iOS and Android apps and the
          website mriplanapp.com, how it is used, who processes it, and the choices you have. MRI Plan is operated by an
          independent developer based in California, United States (“MRI Plan”, “we”, “us”).
        </p>

        <h2>Medical and patient information</h2>
        <p>
          MRI Plan is an educational application. It is not designed or intended to collect, store, or process patient
          information, medical records, or Protected Health Information. Do not enter patient information anywhere in MRI
          Plan, including in support requests, report descriptions, screenshots, or messages sent through our website.
        </p>

        <h2>Information we collect</h2>

        <h3>Account information</h3>
        <ul>
          <li>
            Your email address and a password. Passwords are handled by our authentication provider and are never stored
            by us in readable form.
          </li>
          <li>
            Your name (first, last, or full name) if you provide it when you sign up or in your profile, and an optional
            username.
          </li>
          <li>
            If you use Sign in with Apple or Google Sign-In, we receive an account identifier from that service and the
            email address and name you choose to share. With Sign in with Apple, you may choose to share a private relay
            email address. Google may also provide a link to your Google profile photo; MRI Plan does not display or use
            it.
          </li>
          <li>An account identifier that we assign to your MRI Plan account.</li>
        </ul>

        <h3>Registered devices and the two-device limit</h3>
        <p>
          Each MRI Plan account can be active on up to two devices at a time. To enforce this, we register each device
          you use with your account. For each registered device, we store:
        </p>
        <ul>
          <li>a random installation identifier created by the app;</li>
          <li>the platform (iOS or Android) and the app version;</li>
          <li>when the device was registered and last used;</li>
          <li>
            a device credential: a random secret kept in your device’s secure storage (the iOS Keychain or Android secure
            storage). Our servers store only a one-way hash of it, not the credential itself.
          </li>
        </ul>
        <p>
          On iPhone and iPad, we also store the device model identifier and the device name reported by iOS. On recent
          iOS versions, this name is usually a generic name such as “iPhone”. When you remove or replace a device, its
          record is kept as removed and remains visible in your device list.
        </p>

        <h3>Learning activity and preferences</h3>
        <ul>
          <li>
            <strong>Progress summary:</strong> if you are signed in, your progress summary, such as your score and
            completed exercises, is stored with your account and shown on any device where you sign in.
          </li>
          <li>
            <strong>Saved planning positions:</strong> these are saved on the device where you create them. If you are
            signed in, a copy is also stored with your account, together with your practice sessions and attempts, to
            calculate your progress. These copies are not currently restored to other devices.
          </li>
          <li>
            <strong>Preferences:</strong> some preferences are stored with your account, such as your study level and
            learning level. Others are stored only on your device, such as your app language and your notification
            choice.
          </li>
          <li>If you use MRI Plan without signing in, your progress and saved positions stay on your device.</li>
        </ul>

        <h3>Subscription and purchase information</h3>
        <p>
          If you subscribe to MRI Plan Pro, payment is processed by the Apple App Store or Google Play. MRI Plan does not
          collect, process, or store payment information. We and our subscription provider, RevenueCat, receive
          information about your purchases and subscription status, such as the product, purchase and renewal dates, and
          whether your subscription is active. This information is linked to your MRI Plan account identifier.
        </p>

        <h3>Support requests and diagnostics</h3>
        <ul>
          <li>
            When you send a problem report or feedback in the app, we collect what you enter: category, title,
            description, and the related exam, protocol, or plane.
          </li>
          <li>If you are signed in, the report also includes your account identifier and email address.</li>
          <li>
            If you are signed in, you can choose to attach a screenshot from your photo library. The app asks for access
            only to the image you choose.
          </li>
          <li>
            Each report includes technical details: the app version and build number, platform, device model, and
            operating system version.
          </li>
        </ul>

        <h3>Technical and security information</h3>
        <p>
          When the app connects to our servers, our hosting provider records technical information to operate and secure
          the service, such as IP address, request time, and device or browser type. Sign-in sessions record an IP address
          and device type, and are deleted when your account is deleted.
        </p>

        <h3>Analytics and advertising</h3>
        <p>
          MRI Plan does not request your location, contacts, or browsing history, and it is not designed to collect
          health information.
        </p>
        <p>
          MRI Plan does not include a dedicated analytics or advertising SDK. However, some service providers process
          diagnostic and usage-related information as part of their services:
        </p>
        <ul>
          <li>
            Firebase Cloud Messaging, only if you turn on notifications, processes device and diagnostic information, some
            of which Google uses to operate and measure its service.
          </li>
          <li>
            RevenueCat records subscription events and basic device and app information, and provides us with
            subscription reports.
          </li>
          <li>Supabase and Vercel record technical logs.</li>
        </ul>

        <h2>Push notifications</h2>
        <ul>
          <li>Notifications are optional and turned off by default. Your device will also ask for your permission.</li>
          <li>
            No notification token is created, and your device is not registered for notifications, until you turn them
            on. On iPhone and iPad, the app starts Firebase only when you turn notifications on. On Android, the Firebase
            library starts with the app, as is standard on Android, but it does not create a notification token until you
            turn notifications on.
          </li>
          <li>
            We use Firebase Cloud Messaging, a Google service, to send announcements and update notices to groups of users
            based on app language. We do not send notifications based on your learning activity.
          </li>
          <li>
            When notifications are on, Firebase Cloud Messaging creates a notification token and a Firebase installation
            identifier for your device, and processes the device model, language, time zone, operating system version, and
            the app’s identifier and version. On iPhone and iPad, this includes the device token from Apple’s push
            notification service.
          </li>
          <li>
            MRI Plan does not store your notification token on our servers or link it to your MRI Plan account. Your
            notification choice is stored only on your device.
          </li>
          <li>
            <strong>Turning notifications off in the app</strong> (Profile → Notifications): the app stops showing
            announcements right away. It then removes your device from our notification groups, deletes its notification
            token, and stops Firebase Cloud Messaging from creating a new one. If your device is offline, the app completes
            this the next time it is opened with a connection. Until then, a notification that was already sent may still
            appear.
          </li>
          <li>
            <strong>Turning notifications off in your device settings</strong> stops notifications from appearing right
            away. On iPhone and iPad: Settings → Notifications → MRI Plan. On Android: Settings → Apps → MRI Plan →
            Notifications.
          </li>
        </ul>

        <h2>How we use information</h2>
        <ul>
          <li>
            <strong>Account management and authentication:</strong> creating and securing your account, signing you in,
            and verifying your identity before sensitive actions such as replacing a device or deleting your account.
          </li>
          <li>
            <strong>Educational functionality:</strong> saving your learning progress, practice history, saved planning
            positions, and preferences, and showing your progress summary on devices where you sign in.
          </li>
          <li>
            <strong>Subscriptions and the device limit:</strong> confirming subscription access, restoring purchases to
            the account that made them, and limiting each account to two active devices.
          </li>
          <li>
            <strong>Customer support and technical diagnostics:</strong> responding to your reports and messages and
            fixing problems.
          </li>
          <li>
            <strong>Optional notifications:</strong> sending announcements and update notices if you turn notifications
            on.
          </li>
          <li>
            <strong>Security and service operation:</strong> keeping MRI Plan secure, preventing misuse, and maintaining
            and improving the app.
          </li>
        </ul>

        <h2>Third-party service providers</h2>
        <p>
          We use the following providers to operate MRI Plan. They process information on our behalf, or as part of their
          own platform services, under their own privacy policies.
        </p>
        <ul>
          <li>
            <strong>Supabase</strong> — accounts, sign-in, database, file storage, and the website’s email-confirmation
            page. Our project is hosted in the United States. Processes account details, name, learning activity,
            preferences, device registrations, support reports and screenshots, and technical logs.
          </li>
          <li>
            <strong>RevenueCat</strong> — subscription management. Processes your MRI Plan account identifier, purchase
            and subscription information, and basic device and app details needed to validate purchases.
          </li>
          <li>
            <strong>Apple</strong> (App Store, Sign in with Apple, Apple Push Notification service) — payments and
            subscriptions on iOS, optional sign-in, and delivering notifications to Apple devices. Processes purchase
            information; the Apple account identifier, email, and name you choose to share; and the notification device
            token.
          </li>
          <li>
            <strong>Google</strong> (Google Play, Google Sign-In, Firebase Cloud Messaging) — payments and subscriptions
            on Android, optional sign-in, and sending notifications. Processes purchase information; the Google account
            identifier, email, name, and profile photo link; and, for notifications, the information described under Push
            notifications.
          </li>
          <li>
            <strong>Resend</strong> — delivering app support reports and website contact messages to our inbox by email.
            Processes the report or message contents, your name and email address if provided, technical details, and
            screenshots or a link to them.
          </li>
          <li>
            <strong>Hostinger</strong> — hosting our email inbox ({site.email}). Processes support reports, website
            messages, and emails you send us, including any attachments.
          </li>
          <li>
            <strong>Vercel</strong> — hosting the website and processing the contact form. Processes technical request
            information such as IP address and browser type, and contact form contents while sending them.
          </li>
          <li>
            <strong>YouTube</strong> (Google) — showing videos on the website. When the home page loads, your browser
            requests video thumbnails from Google, which receives your IP address and browser details. A video is loaded
            from YouTube’s privacy-enhanced service only if you choose to play it.
          </li>
        </ul>

        <h2>Our website</h2>
        <ul>
          <li>Our website does not set cookies and does not load analytics or advertising scripts.</li>
          <li>
            Our hosting provider, Vercel, records technical information such as IP address and browser type to deliver
            and secure the site.
          </li>
          <li>
            If you use the contact form, we receive your name, email address, topic, and message by email. The form does
            not store your message on the website.
          </li>
          <li>
            The email-confirmation page processes the confirmation link from your sign-up email in your browser, checks it
            with Supabase, and removes it from the address bar.
          </li>
          <li>Videos on the website are provided by YouTube, as described above.</li>
        </ul>

        <h2>Sharing and disclosure</h2>
        <p>We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
        <p>
          We share information only with the service providers listed above to operate MRI Plan, when required by law, or
          to protect the rights, safety, and security of our users and MRI Plan.
        </p>

        <h2>Advertising and tracking</h2>
        <ul>
          <li>MRI Plan does not show advertising.</li>
          <li>
            We do not track you across other companies’ apps or websites, and we do not share your information with data
            brokers.
          </li>
          <li>We do not sell your personal information or share it for cross-context behavioral advertising.</li>
        </ul>

        <h2>Do Not Track</h2>
        <p>
          Some browsers offer a “Do Not Track” setting. Because MRI Plan does not track users across third-party websites
          or apps, we do not respond differently to these signals.
        </p>

        <h2>Subscription ownership</h2>
        <ul>
          <li>An MRI Plan Pro subscription belongs to the MRI Plan account that purchased it.</li>
          <li>Restoring purchases on a different MRI Plan account does not move the subscription to that account.</li>
          <li>
            To protect subscription ownership, we keep certain information after an account is deleted, as described
            below.
          </li>
        </ul>

        <h2>Data retention and account deletion</h2>
        <p>
          We keep your account information for as long as your account exists. Support screenshots are kept with your
          account until it is deleted; there is no automatic deletion schedule. You can delete your account at any time in
          the app (Profile → Account Settings → Delete Account) or by email. See our{" "}
          <Link href="/delete-account">Account Deletion page</Link> for details.
        </p>

        <h3>When your account is deleted, we delete:</h3>
        <ul>
          <li>your account, profile, and sign-in sessions;</li>
          <li>
            your learning progress, practice history, and the copies of saved planning positions stored with your account;
          </li>
          <li>preferences linked to your account;</li>
          <li>your registered device records;</li>
          <li>support screenshots and other files stored with your account.</li>
        </ul>
        <p>If you signed in with Apple, we also ask Apple to revoke MRI Plan’s access to your Apple account.</p>

        <h3>After deletion, the following may remain:</h3>
        <ul>
          <li>
            <strong>Support reports:</strong> the text of your reports remains, including anything you wrote in them, such
            as names or contact details you typed, together with the related exam, protocol, or plane and the technical
            details. Your account identifier, email address, and screenshot link are removed.
          </li>
          <li>
            <strong>Support screenshots:</strong> the stored file is deleted with your account. Support emails include a
            copy of the screenshot as an attachment and a link to it. The link stops working after three days, but the
            attached copy remains in our inbox until we delete it.
          </li>
          <li>
            <strong>Support correspondence:</strong> reports already delivered to our inbox, website contact messages, and
            emails you exchanged with us remain there until we delete them. You may ask us to delete them.
          </li>
          <li>
            <strong>Identity fingerprints and subscription records:</strong> we keep a record that the account was
            deleted. We may keep one-way, keyed fingerprints of the email address, Apple account, or Google account you
            used to sign in; they cannot be converted back into the original information. We may also keep the related
            subscription customer record at RevenueCat. These records let us verify that you own a subscription if you
            later return with the same sign-in, and prevent another account from claiming it.
          </li>
          <li>
            <strong>Audit records:</strong> any internal audit records may remain, with the reference to your account
            removed.
          </li>
          <li>
            <strong>Purchase records:</strong> Apple and Google keep their own subscription and transaction records
            according to their policies.
          </li>
          <li>
            <strong>Backups and logs:</strong> copies may remain in our service providers’ backups and technical logs
            until they expire under those providers’ schedules.
          </li>
        </ul>
        <p>
          <strong>Deleting your account does not cancel your subscription.</strong> Cancel it in your Apple ID
          subscription settings or in Google Play.
        </p>
        <p>
          Removing the app from your device does not delete your account. Settings and saved planning positions stored
          on your device remain until you remove the app. On iPhone and iPad, the app’s device identifier may remain in
          the device’s secure storage even after the app is removed.
        </p>

        <h2>Your choices and privacy rights</h2>
        <p>In the app, you can edit your name, manage your devices, turn notifications on or off, and delete your account.</p>
        <p>
          You can ask to access, correct, delete, or receive a copy of your personal information by emailing{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to verify your identity, and we will respond as
          required by applicable law.
        </p>
        <p>
          <strong>California residents.</strong> You may have the right to know what personal information we collect, to
          request access, correction, or deletion, and not to be discriminated against for using these rights. As
          described above, we do not sell personal information or share it for cross-context behavioral advertising.
        </p>
        <p>
          <strong>European Economic Area, United Kingdom, and Switzerland.</strong> Where these laws apply, MRI Plan’s
          developer is responsible for your personal information and can be contacted at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. You may have the right to access, correct, delete, restrict,
          or object to the processing of your personal information, to data portability, and to lodge a complaint with
          your local data protection authority. We process information to provide the app you request (contract), for our
          legitimate interests in security, support, and protecting subscription ownership, and with your consent for
          optional notifications and screenshots. You can withdraw consent at any time.
        </p>

        <h2>International data processing</h2>
        <p>
          We and our service providers may process information in the United States and other countries where they
          operate. These countries may have different data protection laws than where you live. Our database is hosted by
          Supabase in the United States.
        </p>

        <h2>Security</h2>
        <p>
          We protect your information with measures such as encrypted connections, access controls, hashed device
          credentials, and your device’s secure storage. No method of transmission or storage is completely secure, and
          we cannot guarantee absolute security.
        </p>

        <h2>Children privacy</h2>
        <p>MRI Plan is not intended for children under the age of 18. We do not knowingly collect personal information from children.</p>

        <h2>Educational use</h2>
        <p>
          MRI Plan is intended solely for educational and training purposes. It is not intended to provide medical advice,
          diagnose medical conditions, or replace professional clinical judgment.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will post the updated version on this page and change
          the “Last Updated” date. If we make significant changes, we may also notify you in the app.
        </p>

        <h2>Contact</h2>
        <p>
          Questions or privacy requests can be sent to MRI Plan at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>
          Website: <a href={site.url}>{site.url.replace("https://", "")}</a>
        </p>
      </div>
    </section>
  );
}
