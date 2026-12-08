import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Bot } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Privacy Policy — ${APP_NAME}`,
  description: `Privacy Policy for ${APP_NAME} (kairozi.com).`,
};

const CONTACT_EMAIL = "nissiexploits@gmail.com";
const CONTACT_PHONE = "+237 673991732";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center space-x-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0071E3] font-bold text-white shadow-xs">
              <Bot className="h-4.5 w-4.5" />
            </div>
            <span className="text-base font-semibold tracking-tight text-slate-900">
              {APP_NAME}
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-2xs space-y-8 text-zinc-800">
          <section className="space-y-2 border-b border-slate-100 pb-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                Privacy Policy
              </h1>
              <p className="text-xs font-medium text-zinc-600">
                Effective Date: 08/12/2026, 20:12:22
              </p>
            </div>
            <p className="text-xs text-zinc-500">
              Powered by{" "}
              <a
                href="https://www.cookiebot.com/us/privacy-policy-generator/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Cookiebot
              </a>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              Introduction and organizational info
            </h2>
            <p className="text-sm leading-relaxed">
              We, at kairozi, are dedicated to serving our customers and
              contacts to the best of our abilities. Part of our commitment
              involves the responsible management of personal information
              collected through our website kairozi.com, and any related
              interactions. Our primary goals in processing this information
              include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
              <li>
                Enhancing the user experience on our platform by understanding
                customer needs and preferences.
              </li>
              <li>
                Providing timely support and responding to inquiries or service
                requests.
              </li>
              <li>
                Improving our products and services to meet the evolving demands
                of our users.
              </li>
              <li>
                Conducting necessary business operations, such as billing and
                account management.
              </li>
            </ul>
            <p className="text-sm leading-relaxed">
              It is our policy to process personal information with the utmost
              respect for privacy and security. We adhere to all relevant
              regulations and guidelines to ensure that the data we handle is
              protected against unauthorized access, disclosure, alteration, and
              destruction. Our practices are designed to safeguard the
              confidentiality and integrity of your personal information, while
              enabling us to deliver the services you trust us with.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
              <li>
                We do not have a designated Data Protection Officer (DPO) but
                remain fully committed to addressing your privacy concerns.
                Should you have any questions or require further information
                about how we manage personal information, please feel free to
                contact us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#0071E3] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                or {CONTACT_PHONE}.
              </li>
            </ul>
            <p className="text-sm leading-relaxed">
              Your privacy is our priority. We are committed to processing your
              personal information transparently and with your safety in mind.
              This commitment extends to our collaboration with third-party
              services that may process personal information on our behalf, such
              as in the case of sending invoices. Rest assured, all activities
              are conducted in strict compliance with applicable privacy laws.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">
              Scope and application
            </h3>
            <p className="text-sm leading-relaxed">
              Our privacy policy is designed to protect the personal information
              of all our stakeholders, including website visitors, registered
              users, and customers. Whether you are just browsing our website
              kairozi.com, using our services as a registered user, or engaging
              with us as a valued customer, we ensure that your personal data is
              processed with the highest standards of privacy and security. This
              policy outlines our practices and your rights related to personal
              information.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">
              Data collection and processing
            </h3>
            <p className="text-sm leading-relaxed">
              Our commitment to transparency and data protection extends to how
              we collect and use your personal information. We gather personal
              data through various interactions, including but not limited to,
              when you utilize our services or products such as Technology &amp;
              Software, or directly provide information to us.
            </p>
            <p className="text-sm leading-relaxed">
              The following list details the types of personal information we
              may process:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm font-semibold">
              <li>First and last name</li>
              <li>Payment information (e.g., credit card number, bank details)</li>
              <li>Browsing history</li>
              <li>IP-based approximate location</li>
              <li>Device ID</li>
            </ul>
            <p className="text-sm leading-relaxed">
              Please note, that we only process information that is essential for
              delivering our services, complying with legal obligations, or
              enhancing your user experience. Your privacy is paramount, and we
              are dedicated to handling your personal information responsibly
              and in accordance with all applicable laws.
            </p>
            <p className="text-sm leading-relaxed">
              At kairozi, we believe in using personal information responsibly
              and ethically. The data we collect serves multiple purposes, all
              aimed at enhancing the services we offer and ensuring the highest
              level of satisfaction among our users, customers, and employees.
              Here are the key ways in which we use the personal information
              collected:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm font-semibold">
              <li>Analytics and performance tracking</li>
              <li>Customizing and adapting user experience</li>
              <li>Processing transactions</li>
              <li>Marketing and advertising</li>
              <li>Customer support</li>
              <li>Compliance with legal obligations</li>
            </ul>
            <p className="text-sm leading-relaxed">
              Your privacy is our priority. We process your personal information
              transparently and in accordance with your preferences and
              applicable privacy laws. We are committed to ensuring that your
              data is used solely for the purposes for which it was collected
              and in ways that you have authorized.
            </p>
          </section>

          <section className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-slate-900">
                Data storage and protection
              </h3>
              <h4 className="text-base font-semibold text-slate-900">
                Data storage
              </h4>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                <li>
                  Personal information is stored in secure servers located in
                  the following locations: United States. For services that
                  require international data transfer, we ensure that such
                  transfers comply with all applicable laws and maintain data
                  protection standards equivalent to those in our primary
                  location.
                </li>
                <li>
                  Data hosting partners: We partner with reputable data hosting
                  providers committed to using state-of-the-art security
                  measures. These partners are selected based on their adherence
                  to stringent data protection standards.
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-semibold text-slate-900">
                Data protection measures
              </h4>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                <li>
                  <strong>Encryption:</strong> To protect data during transfer
                  and at rest, we employ robust encryption technologies.
                </li>
                <li>
                  <strong>Access control:</strong> Access to personal
                  information is strictly limited to authorized personnel who
                  have a legitimate business need to access the data. We enforce
                  strict access controls and regularly review permissions.
                </li>
                <li>
                  <strong>Security audits and monitoring:</strong> Regular
                  security audits are conducted to identify and remediate
                  potential vulnerabilities. We also monitor our systems for
                  unusual activities to prevent unauthorized access.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">
              Data processing agreements
            </h3>
            <p className="text-sm leading-relaxed">
              When we share your data with third-party service providers, we do
              so under the protection of Data Processing Agreements (DPAs) that
              ensure your information is managed in accordance with GDPR and
              other relevant data protection laws. These agreements mandate that
              third parties implement adequate technical and organizational
              measures to ensure the security of your data.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              Transparency and control
            </h4>
            <p className="text-sm leading-relaxed">
              We believe in transparency and providing you with control over
              your personal information. You will always be informed about any
              significant changes to our sharing practices, and where
              applicable, you will have the option to consent to such changes.
            </p>
            <p className="text-sm leading-relaxed">
              Your trust is important to us, and we strive to ensure that your
              personal information is disclosed only in accordance with this
              policy and when there is a justified reason to do so. For any
              queries or concerns about how we share and disclose personal
              information, please reach out to us at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#0071E3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or {CONTACT_PHONE}.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">
              User rights and choices
            </h3>
            <p className="text-sm leading-relaxed">
              At kairozi, we recognize and respect your rights regarding your
              personal information, in accordance with the General Data
              Protection Regulation (GDPR) and other applicable data protection
              laws. We are committed to ensuring you can exercise your rights
              effectively. Below is an overview of your rights and how you can
              exercise them:
            </p>
            <p className="text-sm font-medium">Your rights</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
              <li>
                <strong>Right of access</strong> (
                <a
                  href="https://gdpr.eu/article-15-right-of-access/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 15 GDPR
                </a>
                ): You have the right to request access to the personal
                information we hold about you and to obtain information about
                how we process it.
              </li>
              <li>
                <strong>Right to rectification</strong> (
                <a
                  href="https://gdpr.eu/article-16-right-to-rectification/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 16 GDPR
                </a>
                ): If you believe that any personal information we hold about
                you is incorrect or incomplete, you have the right to request
                its correction or completion.
              </li>
              <li>
                <strong>
                  Right to erasure (&apos;right to be forgotten&apos;)
                </strong>{" "}
                (
                <a
                  href="https://gdpr.eu/article-17-right-to-be-forgotten/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 17 GDPR
                </a>
                ): You have the right to request the deletion of your personal
                information when it is no longer necessary for the purposes for
                which it was collected, among other circumstances.
              </li>
              <li>
                <strong>Right to restriction of processing</strong> (
                <a
                  href="https://gdpr.eu/article-18-right-to-restriction-of-processing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 18 GDPR
                </a>
                ): You have the right to request that we restrict the processing
                of your personal information under certain conditions.
              </li>
              <li>
                <strong>Right to data portability</strong> (
                <a
                  href="https://gdpr.eu/article-20-right-to-data-portability/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 20 GDPR
                </a>
                ): You have the right to receive your personal information in a
                structured, commonly used, and machine-readable format and to
                transmit those data to another controller.
              </li>
              <li>
                <strong>Right to object</strong> (
                <a
                  href="https://gdpr.eu/article-21-right-to-object/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 21 GDPR
                </a>
                ): You have the right to object to the processing of your
                personal information, under certain conditions, including
                processing for direct marketing.
              </li>
              <li>
                <strong>Right to withdraw consent</strong> (
                <a
                  href="https://gdpr.eu/article-7-how-to-get-consent-to-collect-personal-data/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 7(3) GDPR
                </a>
                ): Where the processing of your personal information is based on
                your consent, you have the right to withdraw that consent at any
                time without affecting the lawfulness of processing based on
                consent before its withdrawal.
              </li>
              <li>
                <strong>Right to lodge a complaint</strong> (
                <a
                  href="https://gdpr.eu/article-77-data-subjects-right-to-lodge-a-complaint/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Art. 77 GDPR
                </a>
                ): You have the right to lodge a complaint with a supervisory
                authority if you believe our processing of your personal
                information violates applicable data protection laws.
              </li>
            </ul>
            <h4 className="text-base font-semibold text-slate-900">
              Exercising your rights
            </h4>
            <p className="text-sm leading-relaxed">
              To exercise any of these rights, please contact us at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#0071E3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or {CONTACT_PHONE}. We will respond to your request in accordance
              with applicable data protection laws and within the timeframes
              stipulated by those laws. Please note, in some cases, we may need
              to verify your identity as part of the process to ensure the
              security of your personal information.
            </p>
            <p className="text-sm leading-relaxed">
              We are committed to facilitating the exercise of your rights and
              to ensuring you have full control over your personal information.
              If you have any questions or concerns about how your personal
              information is handled, please do not hesitate to get in touch
              with us.
            </p>
          </section>

          <section className="space-y-4">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-slate-900">
                Cookies and tracking technologies
              </h3>
              <p className="text-sm leading-relaxed">
                At kairozi, we value your privacy and are committed to being
                transparent about our use of cookies and other tracking
                technologies on our website kairozi.com. These technologies play
                a crucial role in ensuring the smooth operation of our digital
                platforms, enhancing your user experience, and providing
                insights that help us improve.
              </p>
              <h4 className="text-base font-semibold text-slate-900">
                Understanding cookies and tracking technologies
              </h4>
              <p className="text-sm leading-relaxed">
                Cookies are small data files placed on your device that enable
                us to remember your preferences and collect information about
                your website usage. Tracking technologies, such as web beacons
                and pixel tags, help us understand how you interact with our
                site and which pages you visit.
              </p>
              <h4 className="text-base font-semibold text-slate-900">
                How we use these technologies
              </h4>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                <li>
                  Essential cookies: Necessary for the website&apos;s
                  functionality, such as authentication and security. They do not
                  require consent.
                </li>
                <li>
                  Performance and analytics cookies: These collect information
                  about how visitors use our website, which pages are visited
                  most frequently, and if error messages are received from web
                  pages. These cookies help us improve our website.
                </li>
                <li>
                  Functional cookies: Enable the website to provide enhanced
                  functionality and personalization, like remembering your
                  preferences.
                </li>
                <li>
                  Advertising and targeting cookies: Used to deliver
                  advertisements more relevant to you and your interests. They
                  are also used to limit the number of times you see an
                  advertisement and help measure the effectiveness of the
                  advertising campaign.
                </li>
              </ul>
              <h4 className="text-base font-semibold text-slate-900">
                Your choices and consent
              </h4>
              <p className="text-sm leading-relaxed">
                Upon your first visit, our website will present you with a
                cookie consent banner, where you can:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                <li>
                  Accept all cookies: Consent to the use of all cookies and
                  tracking technologies.
                </li>
                <li>
                  Reject non-essential cookies: Only essential cookies will be
                  used to provide you with necessary website functions.
                </li>
                <li>
                  Customize your preferences: Choose which categories of cookies
                  you wish to allow.
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-semibold text-slate-900">
                International data transfers
              </h4>
              <p className="text-sm leading-relaxed">
                At kairozi, we may transfer your personal information to
                locations outside of your country of residence, including to
                countries that may have different data protection laws than
                those in your jurisdiction. We want to assure you that any such
                transfers are conducted with the utmost care and in compliance
                with applicable data protection regulations, including the
                General Data Protection Regulation (GDPR).
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-semibold text-slate-900">
                Children&apos;s privacy
              </h4>
              <p className="text-sm leading-relaxed">
                At kairozi, we are committed to protecting the privacy of
                children who use our services. We recognize the importance of
                safeguarding the personal information of minors, and we take
                steps to ensure compliance with applicable laws and regulations,
                including the Children&apos;s Online Privacy Protection Act
                (COPPA) in the United States and similar regulations in other
                jurisdictions.
              </p>
              <h4 className="text-base font-semibold text-slate-900">
                Age requirements
              </h4>
              <p className="text-sm leading-relaxed">
                Our services are not intended for children under the age of 13.
                We do not knowingly collect personal information from children
                under this age without verifiable parental consent. If you are
                under the age of 13, please do not use our services or provide
                any personal information to us.
              </p>
              <h4 className="text-base font-semibold text-slate-900">
                Collection and use of children&apos;s information
              </h4>
              <p className="text-sm leading-relaxed">
                If we become aware that we have inadvertently collected personal
                information from a child under the age of 13 without verifiable
                parental consent, we will take prompt steps to delete such
                information from our records. If you believe that we may have
                collected personal information from a child under the age of 13
                without parental consent, please contact us immediately at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#0071E3] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                or {CONTACT_PHONE}.
              </p>
              <h4 className="text-base font-semibold text-slate-900">
                Verifiable parental consent
              </h4>
              <p className="text-sm leading-relaxed">
                For certain features or services that may be directed towards
                children, we may obtain verifiable parental consent before
                collecting, using, or disclosing personal information from a
                child. Verifiable parental consent may be obtained through
                methods such as:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                <li>
                  Providing a consent form to be signed and returned by the
                  child&apos;s parent or guardian.
                </li>
                <li>
                  Verifying a parent&apos;s identity through a credit card
                  transaction or other means.
                </li>
              </ul>
              <h4 className="text-base font-semibold text-slate-900">
                Parental rights
              </h4>
              <p className="text-sm leading-relaxed">
                Parents or legal guardians of children under the age of 13 have
                the right to review, update, or delete any personal information
                collected from their child. To exercise these rights or to
                request the deletion of a child&apos;s information, please
                contact us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#0071E3] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                or {CONTACT_PHONE}.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">
              Compliance with United States privacy laws
            </h3>
            <p className="text-sm leading-relaxed">
              To appeal a decision we may make regarding your request, please
              contact us within 60 days of receiving our response by submitting
              your request through the link on our website or by using one of
              the following methods:
              <br />
              Email:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#0071E3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <br />
              Phone: 673991732. In your appeal request, please include your
              original request, the date of our response, and a brief
              explanation of why you believe our decision was incorrect.
            </p>
            <p className="text-sm leading-relaxed">
              For residents of the United States of America the following
              provisions apply:
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              A. Individual rights
            </h4>
            <p className="text-sm leading-relaxed">
              The California Consumer Privacy Act provides residents of
              California specific rights regarding their personal information,
              additional to what has been described before.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              B. Right to Know
            </h4>
            <p className="text-sm leading-relaxed">
              You may request that we disclose to you what personal information
              we have collected, used, shared, or sold about you, and why we
              collected, used, shared, or sold that information. Specifically,
              you may request the disclosure of:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
              <li>The categories of personal information collected</li>
              <li>Specific pieces of personal information collected</li>
              <li>
                The categories of sources from which we collected personal
                information
              </li>
              <li>The purposes for which personal information is used</li>
              <li>
                The categories of third parties with whom personal information
                is shared
              </li>
              <li>
                The categories of information that are sold or disclosed to
                third parties
              </li>
            </ul>
            <h4 className="text-base font-semibold text-slate-900">
              C. Right to Delete
            </h4>
            <p className="text-sm leading-relaxed">
              You may request that we delete personal information we have
              collected about you.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              D. Right to Correct
            </h4>
            <p className="text-sm leading-relaxed">
              You may ask us to correct inaccurate information that we have
              about you.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              E. Right to Limit
            </h4>
            <p className="text-sm leading-relaxed">
              You can request us to only use your sensitive personal information
              (for example, your social security number, your genetic data,
              etc.) for limited purposes, such as providing you with the services
              you requested.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              F. Right to Opt-Out
            </h4>
            <p className="text-sm leading-relaxed">
              kairozi does not sell or share personal information. In case your
              data is sold or shared you can make use of your right to opt-out
              of the sale or sharing of personal information by submitting your
              request through the link on our website.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              G. Right to Non-Discrimination
            </h4>
            <p className="text-sm leading-relaxed">
              You have the right to be protected from discrimination for
              exercising your rights.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              H. Submitting requests
            </h4>
            <p className="text-sm leading-relaxed">
              You may submit your request by sending an email to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#0071E3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or by phone at {CONTACT_PHONE}. We will compare the information
              you submit to us with the information we have in our records to
              verify your request. We will then respond to your request in
              accordance with the requirements.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              I. Children under the age of 13
            </h4>
            <p className="text-sm leading-relaxed">
              kairozi recognizes the importance of protecting the privacy of
              minors. We do not knowingly collect or disclose the personal
              information of children under the age of 13. If a child under the
              age of 13 has provided us with personal information, we ask that a
              parent or guardian contacts us by email to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#0071E3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or by phone at {CONTACT_PHONE}.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              J. Sensitive data and/or biometric data
            </h4>
            <p className="text-sm leading-relaxed">
              We only process sensitive personal data with your prior consent
              and only for specific purposes that are clearly disclosed at the
              time of collection. You may withdraw your consent at any time by
              submitting your request through the link on our website or by
              email to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#0071E3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">
              Direct marketing and communications
            </h3>
            <p className="text-sm leading-relaxed">
              At kairozi, we may use your personal information to send you
              direct marketing communications about our products, services,
              promotions, and other relevant information that we believe may be
              of interest to you. We are committed to ensuring that our direct
              marketing practices are transparent, lawful, and in compliance
              with applicable data protection laws, including the General Data
              Protection Regulation (GDPR) and the ePrivacy Directive.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              Obtaining consent for direct marketing
            </h4>
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
              <li>
                Opt-in consent: We will obtain your explicit opt-in consent
                before sending you direct marketing communications, where
                required by law. This means that you will have the opportunity
                to actively consent to receiving marketing messages from us
                before we send them to you.
              </li>
              <li>
                Unsubscribe option: Every direct marketing communication we send
                will include clear instructions on how to unsubscribe or opt-out
                from receiving future marketing communications. You can
                exercise your right to opt-out at any time, and we will promptly
                honor your request to stop sending you marketing messages.
              </li>
            </ul>
            <h4 className="text-base font-semibold text-slate-900">
              Types of direct marketing communications
            </h4>
            <p className="text-sm leading-relaxed">
              We may use your personal information to send you direct marketing
              communications via various channels, including:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm font-semibold">
              <li>Email</li>
              <li>SMS</li>
              <li>In-app messaging</li>
              <li>Chatbots</li>
              <li>Social media platforms</li>
              <li>Referral programs</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">
              Policy updates and changes
            </h3>
            <p className="text-sm leading-relaxed">
              At kairozi, we are committed to keeping you informed about how we
              handle your personal information and any changes to our privacy
              practices. We may update this privacy policy from time to time to
              reflect changes in legal requirements, industry standards, or our
              business operations. We want to assure you that any updates will
              be communicated transparently and in accordance with applicable
              data protection laws.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              Notification of changes
            </h4>
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
              <li>
                Notification process: In the event of significant changes to
                our privacy policy that may affect your rights or the way we
                handle your personal information, we will provide notice through
                prominent means, such as email, website notifications, or other
                appropriate channels. We will also indicate the effective date
                of the updated policy at the top of the document.
              </li>
              <li>
                Reviewing changes: We encourage you to review our privacy policy
                periodically to stay informed about how we collect, use, and
                protect your personal information. Your continued use of our
                services after any changes to the policy signifies your
                acceptance of the updated terms.
              </li>
            </ul>
            <h4 className="text-base font-semibold text-slate-900">
              Opt-in consent for material changes
            </h4>
            <p className="text-sm leading-relaxed">
              For material changes to our privacy policy that require your
              consent under applicable data protection laws, such as the General
              Data Protection Regulation (GDPR), we will seek your explicit
              opt-in consent before implementing the changes. You will have the
              opportunity to review the updated policy and provide your consent
              before any changes take effect.
            </p>
            <h4 className="text-base font-semibold text-slate-900">
              Contact us
            </h4>
            <p className="text-sm leading-relaxed">
              If you have any questions or concerns about our privacy policy or
              any updates to it, please don&apos;t hesitate to contact us at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#0071E3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or {CONTACT_PHONE}. We are here to address any inquiries you may
              have and to ensure that you have the information you need to feel
              confident about how your personal information is handled.
            </p>
          </section>

          <div className="pt-6 border-t border-slate-200 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
            <span>
              Powered by{" "}
              <a
                href="https://www.cookiebot.com/us/privacy-policy-generator/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Cookiebot
              </a>
            </span>
            <a
              href="https://www.cookiebot.com/us/free-privacy-policy-generator/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Generate Yours →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
