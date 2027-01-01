export interface DeliveryZone {
  id: string;
  city: string;
  feeXaf: number;
  eta: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  priceXaf: number;
  inStock: boolean;
  description: string;
}

export interface PaymentMethodsConfig {
  mtnMomoNumber: string;
  mtnMomoName: string;
  orangeMoneyNumber: string;
  orangeMoneyName: string;
  cashOnDelivery: boolean;
  paymentNote: string;
}

export interface BusinessProfileData {
  businessName: string;
  category: string;
  primaryLanguage: "en" | "fr" | "bilingual";
  workingHours: string;
  escalationPhone: string;
  deliveryZones: DeliveryZone[];
  catalog: CatalogProduct[];
  paymentMethods: PaymentMethodsConfig;
}

export interface OwnerMemoryData {
  currentFocus: string[];
  preferences: string[];
  promoRules: string[];
}

export interface BrandKitData {
  logoUrl: string;
  colors: string[];
  voiceGuide: string;
  description: string;
  valueProp: string;
}

export type KnowledgeItemType =
  | "document"
  | "image"
  | "pdf"
  | "url"
  | "folder"
  | "sheet";

export interface KnowledgeItem {
  id: string;
  itemType: KnowledgeItemType;
  title: string;
  contentText: string;
  fileUrl: string;
  fileSizeBytes: number;
  folderId: string | null;
  createdAt: string;
}

export interface DailyQuestionAnswer {
  questionId: string;
  question: string;
  answer: string;
  answeredAt: string;
}

export interface BusinessMemoryData {
  profile: BusinessProfileData;
  brandKit: BrandKitData;
  ownerMemory: OwnerMemoryData;
  items: KnowledgeItem[];
  dailyAnswers: DailyQuestionAnswer[];
  updatedAt: string;
}

export const DAILY_QUESTIONS_POOL: Array<{
  id: string;
  question: string;
  placeholder: string;
}> = [
  {
    id: "dq-delivery",
    question: "What are your delivery fees and timelines for Douala, Yaounde, and other cities?",
    placeholder: "e.g. 1,500 XAF same-day in Douala, 2,500 XAF next-day to Yaounde via agency.",
  },
  {
    id: "dq-bestseller",
    question: "What is your #1 best-selling product or service right now, and its price in XAF?",
    placeholder: "e.g. Signature Hair Care Kit at 25,000 XAF (always in stock).",
  },
  {
    id: "dq-payments",
    question: "How should Watti guide customers to pay via MTN MoMo or Orange Money?",
    placeholder: "e.g. Ask for 50% deposit on MTN MoMo before dispatch, balance on delivery.",
  },
  {
    id: "dq-language",
    question: "Should your crew reply in English, French, or automatically match the customer?",
    placeholder: "e.g. Match the customer's language automatically and keep replies warm and short.",
  },
  {
    id: "dq-objection",
    question: "What is the most common question or hesitation buyers ask before paying?",
    placeholder: "e.g. Buyers ask if products are authentic and how long shipping takes.",
  },
];

export function createDefaultBusinessMemory(
  businessName: string
): BusinessMemoryData {
  return {
    profile: {
      businessName,
      category: "",
      primaryLanguage: "bilingual",
      workingHours: "Mon-Sat, 8:00 AM - 7:00 PM WAT",
      escalationPhone: "",
      deliveryZones: [
        { id: "zone-dla", city: "Douala", feeXaf: 1500, eta: "Same day" },
        { id: "zone-yde", city: "Yaounde", feeXaf: 2500, eta: "24 hours" },
      ],
      catalog: [],
      paymentMethods: {
        mtnMomoNumber: "",
        mtnMomoName: "",
        orangeMoneyNumber: "",
        orangeMoneyName: "",
        cashOnDelivery: true,
        paymentNote: "",
      },
    },
    brandKit: {
      logoUrl: "",
      colors: ["#0071E3", "#0F172A", "#10B981"],
      voiceGuide: "",
      description: "",
      valueProp: "",
    },
    ownerMemory: {
      currentFocus: [],
      preferences: [],
      promoRules: [],
    },
    items: [],
    dailyAnswers: [],
    updatedAt: new Date().toISOString(),
  };
}

export function computeProfileCompletion(memory: BusinessMemoryData): number {
  const checks = [
    Boolean(memory.profile.businessName.trim()),
    Boolean(memory.profile.category.trim()),
    memory.profile.catalog.length > 0,
    Boolean(
      memory.profile.paymentMethods.mtnMomoNumber.trim() ||
        memory.profile.paymentMethods.orangeMoneyNumber.trim()
    ),
    Boolean(memory.profile.escalationPhone.trim()),
    Boolean(memory.brandKit.voiceGuide.trim()),
    Boolean(memory.brandKit.description.trim()),
    Boolean(memory.brandKit.valueProp.trim()),
  ];
  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}
