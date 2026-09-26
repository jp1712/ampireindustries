// assets/js/products/product-data.js
window.products = [
  {
    id: "1",
    name: "Bare Rectangular Strip & Wire",
    category: "Bare Wire",
    description: "Bare copper and aluminium strip and wire for electrical, transformer, and industrial applications.",
    material: "Copper / Aluminium",
    voltage: "600/1100V",
    availability: "Ready stock and custom lengths",
    images: [
      "assets/img/products/1.jpg",
      "assets/img/products/2.jpg"
    ],
    features: [
      "High conductivity copper and aluminium options",
      "Precision temper and size control",
      "Suitable for transformer and industrial wiring",
      "Available in annealed, half hard, and hard tempers"
    ],
    standards: [
      { property: "Copper Standard", value: "IEC-60317-12 / NEMA MW-15" },
      { property: "Aluminium Standard", value: "EC Grade" }
    ],
    specTables: [
      {
        title: "Bare Copper Rectangular Strip & Wire",
        headers: ["Temper", "Size Range", "Type of Copper"],
        rows: [
          ["Annealed (soft)", "Area: 3 - 75 sq. mm", "Grade: ETP & OFC"],
          ["Half Hard", "Min. Size: 4 x 2 mm", "Copper Purity: 99.97% (min)"],
          ["Hard", "Max Size: 20 x 4 mm", "Conductivity (%IACS): 100% (min)"]
        ]
      },
      {
        title: "Bare Aluminium Rectangular Strip & Wire",
        headers: ["Temper", "Size Range", "Type of Aluminium"],
        rows: [
          ["Annealed (soft)", "Area: 3 - 75 sq. mm", "Grade: EC Grade"],
          ["Half Hard", "Min. Size: 2 x 3 mm", "Aluminium Purity: 99.5% (min)"],
          ["Hard", "Max Size: 25 x 5 mm", "Conductivity (%IACS): 61.5% (min)"]
        ]
      }
    ]
  },
  {
    id: "2",
    name: "Double Fibreglass Covered Wire",
    category: "DFGC Wire",
    description: "High-temperature fiberglass covered copper and aluminium wire with premium insulation for demanding applications.",
    material: "Copper / Aluminium",
    voltage: "Up to 200°C",
    availability: "Made to order, fast lead times",
    images: [
      "assets/img/products/5.jpg",
      "assets/img/products/6.jpg"
    ],
    features: [
      "Glass fibre insulation for thermal stability",
      "Suitable for high-temperature and electrical applications",
      "Available in round and flat wire formats",
      "Meets international DFGC standards"
    ],
    standards: [
      { property: "Standards", value: "IEC-60317-31 / IS-13730-31 / IEC-60317-32 / IS-13730-32 / IEC-60317-33 / IS-13730-33" }
    ],
    specTables: [
      {
        title: "DFGC Copper & Aluminium Wire",
        headers: ["Temp Class", "Type of Insulation", "Size Range", "Specification"],
        rows: [
          ["'F', 155°C", "Single / Double Layer of Glass Fibre Yarn & Impregnated with Class F / H / C Varnish", "Round Wire: 1 - 5 mm; Flat Wire: Min. 4 x 2 mm; Max Size: 20 x 4 mm", "IEC-60317-31 / IS-13730-31 / IEC-60317-32 / IS-13730-32"],
          ["'C', 200°C", "Single / Double Layer of Glass Fibre Yarn & Impregnated with Class F / H / C Varnish", "Round Wire: 1 - 5 mm; Flat Wire: Min. 4 x 2 mm; Max Size: 20 x 4 mm", "IEC-60317-33 / IS-13730-33 / NEMA MW 41 & 43.5"]
        ]
      }
    ]
  },
  {
    id: "3",
    name: "Enamelled Rectangular Strip & Wire",
    category: "Enamelled Wire",
    description: "Enamelled copper and aluminium rectangular strip and wire, designed for reliable thermal and electrical performance.",
    material: "Copper / Aluminium",
    voltage: "600/1100V",
    availability: "Ready for dispatch",
    images: [
      "assets/img/products/8.jpg",
      "assets/img/products/9.jpg"
    ],
    features: [
      "Class-based enamel insulation",
      "High temperature stability",
      "Precise round and flat wire dimensions",
      "Suitable for motors, transformers, and inductors"
    ],
    standards: [
      { property: "Standards", value: "IEC-60317-18 / IS-13730-16 / IEC-60317-28 / IS-13730-28 / IEC-60317-29 / IS-13730-29 / NEMA MW-26" }
    ],
    specTables: [
      {
        title: "Enamelled Rectangular Copper & Aluminium Strip",
        headers: ["Temp Class", "Type of Insulation", "Size Range", "Specification"],
        rows: [
          ["'B', 105°C / 120°C", "Polyvinyl Acetal (PVA / PVF)", "Area: 3 - 75 sq. mm", "IEC-60317-18 / NEMA MW-18"],
          ["'F', 155°C", "Polyester", "Min. Size: 3 x 1 mm (Cu); 3 x 2 mm (Al)", "IEC-60317-16 / IS-13730-16"],
          ["'H', 180°C", "Polyesterimide", "Max Size: 20 x 4 mm", "IEC-60317-28 / IS-13730-28"],
          ["'C', 200°C", "Polyesterimide (base coat) + Polyamide-imide (top coat)", "Max Size: 20 x 4 mm", "IEC-60317-29 / IS-13730-29 / NEMA MW-26"]
        ]
      }
    ]
  },
  {
    id: "4",
    name: "Paper Covered Wire",
    category: "Paper Covered Wire",
    description: "Kraft-paper insulated copper and aluminium wire for thermal protection and safety.",
    material: "Copper / Aluminium",
    voltage: "105°C",
    availability: "Custom-built on demand",
    images: [
      "assets/img/products/10.jpg",
      "assets/img/products/11.jpg"
    ],
    features: [
      "Kraft paper insulation for thermal protection",
      "Ideal for equipment requiring secure insulation",
      "Reliable for electrical and industrial applications"
    ],
    standards: [
      { property: "Standards", value: "IEC-60317-27 / IS-13730-27 / NEMA MW 31 & 33" }
    ],
    specTables: [
      {
        title: "Paper Covered Copper & Aluminium Wire",
        headers: ["Temp Class", "Type of Insulation", "Size Range", "Specification"],
        rows: [
          ["105°C", "Kraft Paper", "Round Wire: 1 - 5 mm; Min Size: 3 x 2 mm; Max Size: 20 x 5 mm", "IEC-60317-27 / IS-13730-27 / NEMA MW 31 & 33"]
        ]
      }
    ]
  }
];
