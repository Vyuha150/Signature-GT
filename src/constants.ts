export const APP_CONFIG = {
  name: "Signature Global Trade",
  shortName: "Signature GT",
  tagline: "Where Source Meets Destination",
  contact: {
    phone: "+1 (555) 123-4567",
    email: "inquiry@signaturegt.com",
    address: "Global Trade Center, Suite 500, Dubai, UAE",
    whatsapp: "https://wa.me/15551234567"
  },
  colors: {
    navy: "#020617",
    gold: "#D4AF37",
    accentBlue: "#3B82F6"
  }
};

export const PRODUCT_CATEGORIES = [
  {
    id: "staples",
    title: "Rice & Grains",
    description: "Premium long-grain and value-added staples.",
    items: ["Basmati Rice", "Non-Basmati Rice", "Value-added Grains"]
  },
  {
    id: "spices",
    title: "Exotic Spices",
    description: "Pure, high-potency spices sourced from original roots.",
    items: ["Dried Chilies", "Turmeric", "Ginger", "Cardamom", "Pepper"]
  },
  {
    id: "produce",
    title: "Fresh Produce",
    description: "Farm-fresh vegetables and therapeutic plants.",
    items: ["Aloe Vera", "Tomatoes", "Onions"]
  }
];

export const SERVICES = [
  {
    id: "import-export",
    title: "Global Import & Export",
    description: "Seamless cross-border trade solutions for bulk commodities."
  },
  {
    id: "sourcing",
    title: "Strategic Sourcing",
    description: "Direct-from-farm procurement ensuring traceability and quality."
  },
  {
    id: "logistics",
    title: "End-to-End Logistics",
    description: "Complex supply chain management from portal to destination."
  },
  {
    id: "quality-assurance",
    title: "Quality Assurance",
    description: "Rigorous testing and certification protocols for global standards."
  },
  {
    id: "agri-consulting",
    title: "Agri Consulting",
    description: "Expert guidance on crop management and export readiness."
  }
];

export const PRODUCT_DETAILS: Record<string, any> = {
  "basmati-rice": {
    name: "Premium Long-Grain Basmati",
    category: "Rice & Grains",
    origin: "Indo-Gangetic Plain",
    packaging: "2kg, 5kg, 10kg, 25kg (BPP/Non-Woven)",
    moq: "20 Metric Tons (1 Container)",
    specs: ["Grain Length: 8.2mm+", "Purity: 95%+", "Moisture: <12%", "Aroma: Intense/Natural"],
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?q=80&w=2000"
  },
  "dried-chilies": {
    name: "S17 Teja Dried Red Chilies",
    category: "Exotic Spices",
    origin: "Guntur, India",
    packaging: "5kg, 10kg, 25kg Jute/PP Bags",
    moq: "5 Metric Tons",
    specs: ["SHU: 65,000 - 85,000", "Length: 6-8cm", "Skin: Wrinkled/Thin", "Moisture: <10%"],
    image: "https://images.unsplash.com/photo-1596450514735-3004313f8c85?q=80&w=2000"
  },
  "aloe-vera": {
    name: "Organic Aloe Barbadensis Miller",
    category: "Fresh Produce",
    origin: "Arid Zones",
    packaging: "Crates / Corrugated Boxes",
    moq: "2 Metric Tons",
    specs: ["Leaf Weight: 400g - 800g", "Color: Deep Green", "Purity: 100% Organic", "Certification: Global GAP"],
    image: "https://images.unsplash.com/photo-1596003906949-67221c37965c?q=80&w=2000"
  },
  "turmeric": {
    name: "Curcumin-Rich Turmeric Finger",
    category: "Exotic Spices",
    origin: "Southern Asia",
    packaging: "25kg, 50kg Double Jute Bags",
    moq: "10 Metric Tons",
    specs: ["Curcumin: 3.5% - 5%", "Type: Polished/Unpolished", "Length: 5cm+", "Foreign Matter: <1%"],
    image: "https://images.unsplash.com/photo-1621506289947-f2271829e001?q=80&w=2000"
  }
};
