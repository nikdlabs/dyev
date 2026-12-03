import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BackCheck Privacy Policy",
  description: "How the BackCheck Android app handles camera frames, saved scans and exports.",
  alternates: { canonical: "/products/backcheck/privacy/" },
  openGraph: { title: "BackCheck Privacy Policy | Dyev", url: "/products/backcheck/privacy/" },
};

export default function BackCheckPrivacyPage() {
  return <section className="legal shell page-entry">
    <p className="eyebrow">BackCheck · Legal</p>
    <h1>BackCheck Privacy Policy</h1>
    <p>Updated 3 December 2026</p>

    <h2>Camera and on-device processing</h2>
    <p>BackCheck asks for camera access to preview, capture and compare photos. Face and pose landmarks are processed on your device to guide capture and select clear real frames. The app does not identify people or create an identity profile. BackCheck has no account, ads, analytics or app server. The app does not send camera images or landmarks to us or another service.</p>

    <h2>Temporary and saved photos</h2>
    <p>Scan photos are temporarily stored in the app&apos;s private cache. You can remove them in Guide → Clear temporary scans; the temporary session is also cleared when the app starts again. A scan you explicitly save to Journal, and its optional name, stays in private storage on this device and is excluded from app backups. Delete it in Journal to remove it. Uninstalling BackCheck removes its private data.</p>

    <h2>Mirror and exports</h2>
    <p>The delayed mirror holds frames in memory while you use it. BackCheck does not save mirror video. Export happens only when you choose a photo and a location using Android&apos;s document picker. A copy exported to another app or storage provider is controlled by that provider; delete it there if you no longer want it.</p>

    <h2>Voice and permissions</h2>
    <p>BackCheck requests camera permission for its core features. Spoken guidance uses preset phrases with an installed offline English voice, or tones if no suitable voice is available. BackCheck does not request microphone, photo-library, location or internet permission.</p>

    <h2>Your choices and contact</h2>
    <p>You can deny camera access, clear temporary scans, delete Journal scans and choose whether to export photos. For privacy questions, contact <a href="mailto:hello@dyev.in">hello@dyev.in</a>.</p>
  </section>;
}
