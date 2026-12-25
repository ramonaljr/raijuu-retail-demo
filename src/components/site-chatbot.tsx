"use client";

import { usePathname } from "next/navigation";
import {
  DemoChatbot,
  type DemoChatbotConfig,
} from "@/components/crm/chatbot";

const config: DemoChatbotConfig = {
  brand: "Kaeva Atelier",
  basePath: "/retail-demo",
  assistantName: "Noelle",
  roleLabel: "Stylist AI",
  launcherLabel: "Ask Noelle",
  headline: "Find the piece that fits your wardrobe.",
  greeting:
    "I'm Noelle, Kaeva's styling concierge. Ask about collections, sizing, shipping, or a 1:1 virtual styling session.",
  placeholder: "Ask about fit, fabrics, or styling…",
  accent: "#7a2e14",
  launcherBg: "#15120f",
  funnelCta: { label: "Take the 60-second Style Quiz", href: "/funnel" },
  suggestions: [
    {
      prompt: "Help me find my size",
      reply:
        "Most Kaeva pieces are cut with a relaxed, architectural drape, so take your usual size for the intended silhouette. In shirting and outerwear you can size down one step for a closer shoulder. Trousers are true to waist, and the Sculpted Knit Top is true to size. Everything runs XS–XL.",
      followUps: ["Returns & exchanges", "Book virtual styling"],
    },
    {
      prompt: "Book a virtual styling session",
      reply:
        "Take the 60-second Style Quiz and our stylists will text you a curated 3-piece edit, then reserve a complimentary 20-minute fitting call. It works for both our SoHo and Copenhagen studios.",
      followUps: ["What are your price ranges?", "Shipping & returns"],
      action: { label: "Start the Style Quiz", href: "/funnel" },
    },
    {
      prompt: "Show me the collections",
      reply:
        "Three edits this season: Everyday Essentials (shirts, knitwear & basics), Modern Tailoring (trousers, jackets & coats) and Elevated Basics (tees, knits & layers). All are cut from Belgian flax linen, Biella merino and organic cotton poplin in small runs.",
      followUps: ["What are your price ranges?", "Book virtual styling"],
    },
  ],
  intents: [
    {
      id: "pricing",
      keywords: [
        "price", "prices", "pricing", "cost", "how much", "budget", "expensive",
        "afford", "range", "dollar", "sale", "discount",
      ],
      reply:
        "Pieces run from $78 (the Sculpted Knit Top) through $95 shirting, $135 tailored trousers and $195 merino knits, up to $210–$365 for jackets, blazers and the Relaxed Poplin Trench. Shipping is free express over $250.",
      followUps: ["Show me the collections", "Shipping & returns"],
    },
    {
      id: "collections",
      keywords: [
        "collection", "collections", "shirt", "knit", "knitwear", "tailoring",
        "trouser", "coat", "jacket", "blazer", "trench", "basics", "essentials",
        "linen", "merino", "fabric", "lookbook", "autumn", "winter", "capsule", "new arrivals",
      ],
      reply:
        "Our Autumn–Winter 2026 Capsule spans Everyday Essentials, Modern Tailoring and Elevated Basics. Favourites include The Essential Oversized Shirt, The Modern Tailored Trouser, the Merino Crewneck and the Double-Breasted Sand Blazer. Want a stylist to pull a 3-piece edit for you?",
      followUps: ["Book virtual styling", "Help me find my size"],
      action: { label: "Take the Style Quiz", href: "/funnel" },
    },
    {
      id: "booking",
      keywords: [
        "book", "appointment", "fitting", "styling", "stylist", "virtual",
        "private", "reserve", "consult", "quiz", "personal shopper", "session",
      ],
      reply:
        "Complete the 60-second Style Quiz and we'll match your silhouette, fabrics and budget. A stylist then texts you a curated 3-piece edit and reserves a complimentary 20-minute fitting call, in the SoHo showroom or virtually.",
      followUps: ["Where are your showrooms?", "What are your price ranges?"],
      action: { label: "Start the Style Quiz", href: "/funnel" },
    },
    {
      id: "location-hours",
      keywords: [
        "where", "location", "locations", "address", "store", "showroom", "visit",
        "hours", "open", "close", "soho", "copenhagen", "new york", "mercer", "bredgade",
      ],
      reply:
        "You can visit us at 118 Mercer St in SoHo, New York, or Bredgade 42 in Copenhagen. Hours are Mon–Sat, 10:00 AM–7:00 PM EST. Complimentary repairs (buttons, seams, steam pressing) are done in either showroom.",
      followUps: ["Book virtual styling", "Talk to a person"],
    },
    {
      id: "sizing-returns",
      keywords: [
        "size", "sizing", "fit", "fits", "xs", "xl", "true to size", "measure",
        "return", "returns", "exchange", "refund", "ship", "shipping", "delivery",
        "repair", "repairs", "tags", "courier",
      ],
      reply:
        "Take your usual size for the intended drape, or size down one step in shirting and outerwear for a closer fit. Unworn pieces with tags can be returned or exchanged within 30 days using the prepaid courier label in every parcel. Express shipping is free over $250, and repairs are always complimentary.",
      followUps: ["Book virtual styling", "What are your price ranges?"],
    },
    {
      id: "human-contact",
      keywords: [
        "human", "person", "phone", "call", "contact", "email", "concierge",
        "agent", "speak", "talk", "someone", "text", "help",
      ],
      reply:
        "Our concierge team is happy to help. Call (212) 555-0149 or email concierge@kaeva-demo.example, Mon–Sat 10:00 AM–7:00 PM EST. If you'd rather have a stylist text you, take the Style Quiz and leave your number.",
      followUps: ["Book virtual styling", "Where are your showrooms?"],
      action: { label: "Take the Style Quiz", href: "/funnel" },
    },
  ],
  fallbackReply:
    "I can help with collections, sizing and fit, pricing, shipping and returns, or booking a 1:1 virtual styling session. Try one of those, or call our concierge at (212) 555-0149.",
};

export function SiteChatbot() {
  const pathname = usePathname();
  return <DemoChatbot config={config} pathname={pathname} />;
}
