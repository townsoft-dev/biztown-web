import type { NhaloReleasesContent } from "../nhalo-releases-types";

export const NHALO_RELEASES: NhaloReleasesContent = {
  tag: "What's new",
  title: { lead: "NhàLo keeps getting", mark: "free updates" },
  lead: "Every release makes running your rentals a little easier. Update the app on your phone to get the new features.",
  store: { prefix: "Get it on", lang: "en" },
  versionLabel: "Version",
  latest: "Latest",
  upcoming: "Coming soon",
  releases: [
    {
      version: "0.1.5",
      date: "2026-12-29",
      title: "Send next month's invoices early, with video guides in the app",
      points: [
        "Create and send next month's invoices as soon as the readings are in — no need to wait for the 1st. Due dates still follow the contract.",
        "Creating one invoice: choose to send it by Zalo, Email or yourself.",
        "In-app video guides: tap ? on the sign-in, add property, room, rent out and Collect screens.",
        "Reminders to record readings and send invoices follow each property's payment due day; properties with the same due day share one notification.",
        "A property's shared amenities are pre-selected for new rooms; editing them also updates rooms that haven't been changed on their own.",
      ],
    },
    {
      version: "0.1.4",
      date: "2026-12-24",
      title: "Record next month's readings on any day",
      points: [
        "Record next month's electricity and water readings on any day of the month — no need to wait until the 25th.",
        "Editing a room shows all fixed fees (Wi-Fi, trash, parking…).",
        "Rooms with their own prices can edit, add or remove fees right there, with no more duplicated fees.",
      ],
    },
    {
      version: "0.1.3",
      date: "2026-12-12",
      title: "Catch up on readings at once, invoices show old → new readings",
      points: [
        "Missing readings for several months? Fill them all in on one screen, month by month.",
        "Contracts from before NhàLo: earlier months are not counted as unpaid.",
        "Invoices show old → new readings so tenants can check for themselves.",
        "Send invoices yourself: save the image or copy the link.",
        "Smoother move-out, with utilities matching the invoice.",
        "Phone number check before sending on Zalo, so invoices reach the right person.",
      ],
    },
    {
      version: "0.1.2",
      date: "2026-12-05",
      title: "More flexible billing, Excel / PDF reports",
      points: [
        "Tenant moves in or out mid-month: charge the full month or split by days stayed.",
        "Add extra charges or deductions when creating an invoice or at move-out, and edit each item later.",
        "Export your data to Excel and a PDF summary report, sent to your email or shared via Zalo.",
        "Advance notice of system maintenance.",
      ],
    },
    {
      version: "0.1.1",
      date: "2026-11-20",
      title: "Snap the meter, NhàLo reads it for you",
      points: [
        "Take a photo or pick one your tenant sent on Zalo. AI reads the number and fills it in for you to check.",
        "No signal? Keep recording readings, NhàLo sends them when you're back online.",
        "Monthly reminders: time to record readings, a property is ready for invoicing, a contract has just expired.",
        "A warning when your electricity price is above the household tier 2 rate in the new tariff.",
        "Contact NhàLo on Zalo right from the app.",
      ],
    },
    {
      version: "0.1.0",
      date: "2026-11-03",
      title: "NhàLo launches: rental management on your phone",
      points: [
        "Manage properties, rooms, tenants and contracts in one place.",
        "Record meter readings, NhàLo calculates and creates invoices.",
        "Send invoices to tenants via Zalo and email, with a bank-transfer QR code.",
        "Move-out: NhàLo works out the deposit refund or the balance due.",
        "Add managers to look after your properties together.",
      ],
    },
  ],
};
