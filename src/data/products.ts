import { Product } from '../types';

export const CATEGORIES_WITH_METADATA = [
  { id: 'smartphones', name: 'Smartphones & Tablets', icon: 'Smartphone' },
  { id: 'laptops', name: 'Laptops & Computers', icon: 'Laptop' },
  { id: 'tvs', name: 'TVs & Monitors', icon: 'Tv' },
  { id: 'audio', name: 'Audio & Headphones', icon: 'Headphones' },
  { id: 'cameras', name: 'Cameras & Photography', icon: 'Camera' },
  { id: 'gaming', name: 'Gaming & Consoles', icon: 'Gamepad2' },
  { id: 'home_appliances', name: 'Home Appliances', icon: 'Container' },
  { id: 'kitchen', name: 'Kitchen Appliances', icon: 'ChefHat' },
  { id: 'fashion', name: 'Fashion & Footwear', icon: 'Shirt' },
  { id: 'beauty', name: 'Beauty & Skincare', icon: 'Sparkles' },
  { id: 'fitness', name: 'Fitness & Sports', icon: 'Dumbbell' },
  { id: 'automotive', name: 'Automobiles & Accessories', icon: 'Car' },
  { id: 'books', name: 'Books & E-readers', icon: 'BookOpen' },
  { id: 'toys', name: 'Toys & Kids', icon: 'Baby' },
  { id: 'furniture', name: 'Furniture & Home Decor', icon: 'Sofa' },
  { id: 'health', name: 'Health & Wellness', icon: 'HeartPulse' },
  { id: 'pets', name: 'Pet Products', icon: 'Cat' },
  { id: 'tools', name: 'Tools & Hardware', icon: 'Wrench' }
];

export const products: Product[] = [
  // CATEGORY 1: Smartphones & Tablets
  {
    id: 1,
    name: "iPhone 16 Pro",
    brand: "Apple",
    category: "Smartphones & Tablets",
    price: 119900,
    image: "https://images.unsplash.com/photo-1727376326620-801fc094be4a?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 12400,
    sentimentScore: 88,
    expertScore: 92,
    specs: { 
      "Display": "6.3-inch Super Retina XDR OLED (120Hz)", 
      "Processor": "Apple A18 Pro (3nm)", 
      "Battery": "4685 mAh", 
      "Camera": "48MP Main + 48MP Ultra-Wide + 12MP Telephoto",
      "Storage": "256GB"
    },
    pros: ["Best-in-class videography and photo quality", "Blazing-fast A18 Pro silicon", "Robust titanium frame design"],
    cons: ["Premium price point in India", "Slow 25W MagSafe charging speed"],
    buyUrl: "https://www.apple.com/in/iphone-16-pro/",
    reviews: [
      { user: "Sarah K.", rating: 5, text: "The camera is flawless, especially the macro settings. Truly a pro device in India.", date: "2026-04-12", sentiment: "Positive" },
      { user: "Marcus D.", rating: 4, text: "Outstanding processor speed, but battery life is roughly the same as the 15 Pro.", date: "2026-03-30", sentiment: "Positive" }
    ]
  },
  {
    id: 2,
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Smartphones & Tablets",
    price: 129999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 9800,
    sentimentScore: 85,
    expertScore: 90,
    specs: { 
      "Display": "6.8-inch Dynamic AMOLED 2X", 
      "Processor": "Snapdragon 8 Elite", 
      "Battery": "5000 mAh (45W)", 
      "Camera": "200MP Main + 50MP Zoom",
      "Storage": "256GB"
    },
    pros: ["Integrated S-Pen stylus versatility", "Astonishing 200MP detail and 100x zoom", "Ultra-bright anti-reflective display"],
    cons: ["Bulky and hard to use one-handed", "Slightly oversaturated colors by default"],
    buyUrl: "https://www.samsung.com/in/",
    reviews: [
      { user: "David L.", rating: 5, text: "S-Pen is incredibly useful for remote shots and reading notes. Highly recommend.", date: "2026-05-18", sentiment: "Positive" }
    ]
  },
  {
    id: 3,
    name: "OnePlus 12",
    brand: "OnePlus",
    category: "Smartphones & Tablets",
    price: 64999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 5200,
    sentimentScore: 89,
    expertScore: 88,
    specs: { 
      "Display": "6.82-inch AMOLED", 
      "Processor": "Snapdragon 8 Gen 3", 
      "Battery": "5400 mAh (100W SUPERVOOC)", 
      "Camera": "50MP Hasselblad Main",
      "Storage": "256GB"
    },
    pros: ["Extreme fast-charging options up to 100W", "Gorgeous brightness reach of 4500 nits", "Superb Hasselblad photographic tuning"],
    cons: ["Slightly slippery dynamic back design", "Curved glass display is hard to find screen guards for"],
    buyUrl: "https://www.oneplus.in/",
    reviews: [
      { user: "Varun Nair", rating: 5, text: "The battery charging speed is mindblowing! 100W gets to 100% in 26 minutes.", date: "2026-05-22", sentiment: "Positive" }
    ]
  },
  {
    id: 31,
    name: "iQOO Neo 9 Pro",
    brand: "iQOO",
    category: "Smartphones & Tablets",
    price: 36999,
    image: "https://images.unsplash.com/photo-1565630916779-e303be97b6f5?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 4200,
    sentimentScore: 87,
    expertScore: 86,
    specs: {
      "Display": "6.78-inch 144Hz LTPO AMOLED",
      "Processor": "Snapdragon 8 Gen 2",
      "Battery": "5160 mAh (120W FlashCharge)",
      "Camera": "50MP Sony IMX920",
      "Storage": "256GB UFS 4.0"
    },
    pros: ["Incredible processor performance under 40k", "Lightning-fast 120W charging adapter in the box", "Smooth 144Hz gaming frame rates"],
    cons: ["Funtouch OS has pre-installed bloatware apps", "Plastic side frame rails"],
    buyUrl: "https://www.iqoo.com/in",
    reviews: [
      { user: "Tarun N.", rating: 5, text: "Absolute monster for gaming. Doesn't lag at all, and charges under 25 minutes!", date: "2026-05-02", sentiment: "Positive" }
    ]
  },
  {
    id: 32,
    name: "Nothing Phone (2a) Plus",
    brand: "Nothing",
    category: "Smartphones & Tablets",
    price: 27999,
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 3800,
    sentimentScore: 86,
    expertScore: 84,
    specs: {
      "Display": "6.7-inch 120Hz Flexible AMOLED",
      "Processor": "MediaTek Dimensity 7350 Pro",
      "Battery": "5000 mAh (50W)",
      "Camera": "50MP Main (OIS) + 50MP Ultra-Wide",
      "Storage": "256GB"
    },
    pros: ["Unique semi-transparent back panel with Glyph Interface", "Stellar clean Nothing OS experience (No bloatware)", "Very balanced symmetric bezels display"],
    cons: ["No charger included in the Indian retail box", "Plastic build materials back scratches easily"],
    buyUrl: "https://in.nothing.tech/",
    reviews: [
      { user: "Vikram S.", rating: 5, text: "Beautiful design, fluid OS feels like an iPhone but with raw Android freedom. Best UI under 30k.", date: "2026-05-18", sentiment: "Positive" }
    ]
  },
  {
    id: 33,
    name: "OnePlus Nord CE4",
    brand: "OnePlus",
    category: "Smartphones & Tablets",
    price: 24999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 3100,
    sentimentScore: 82,
    expertScore: 80,
    specs: { 
      "Display": "6.7-inch FHD+ AMOLED (120Hz)", 
      "Processor": "Snapdragon 7 Gen 3", 
      "Battery": "5500 mAh (100W Charging)", 
      "Camera": "50MP Sony + 8MP Wide",
      "Storage": "128GB" 
    },
    pros: ["Sensational battery life with 5500 mAh", "100W charger included in the Indian box", "Extremely light and ergonomic chassis"],
    cons: ["No alert slider", "Macro capability is average"],
    buyUrl: "https://www.oneplus.in/nord-ce4-5g",
    reviews: [
      { user: "Aakash G.", rating: 5, text: "Value king in under 25k budget! Extremely rapid standard performance.", date: "2026-04-10", sentiment: "Positive" }
    ]
  },
  {
    id: 34,
    name: "Redmi Note 13 5G",
    brand: "Xiaomi",
    category: "Smartphones & Tablets",
    price: 16999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 12200,
    sentimentScore: 81,
    expertScore: 80,
    specs: {
      "Display": "6.67-inch FHD+ AMOLED (120Hz)",
      "Processor": "MediaTek Dimensity 6080",
      "Battery": "5000 mAh (33W)",
      "Camera": "108MP Main + 8MP Wide + 2MP Macro",
      "Storage": "128GB"
    },
    pros: ["Super slim borders bezel design in budget segment", "Splendid 108MP daytime photos", "Super lightweight body (173g)"],
    cons: ["Mono speaker audio output only", "Comes loaded with some MIUI promotional app suggestions"],
    buyUrl: "https://www.mi.com/in/",
    reviews: [
      { user: "Mohit R.", rating: 4, text: "Ideal budget phone for parents. Big bright screen, strong network reception, and great battery.", date: "2026-04-20", sentiment: "Positive" }
    ]
  },
  {
    id: 35,
    name: "Realme Narzo N53",
    brand: "Realme",
    category: "Smartphones & Tablets",
    price: 8999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80",
    rating: 4.2,
    reviewCount: 8800,
    sentimentScore: 78,
    expertScore: 75,
    specs: {
      "Display": "6.74-inch 90Hz Display",
      "Processor": "Unisoc T612 SoC",
      "Battery": "5000 mAh (33W DartCharge)",
      "Camera": "50MP AI Main Camera",
      "Storage": "64GB / 128GB"
    },
    pros: ["Incredibly cheap under 10k phone with 33W fast charger", "Aesthetic golden slim outline mimics premium design", "Mini Capsule status notification overlay"],
    cons: ["Performance lags slightly under heavy apps", "Basic plastic back is highly fingerprint prone"],
    buyUrl: "https://www.realme.com/in/",
    reviews: [
      { user: "Rajesh K.", rating: 5, text: "Excellent primary budget phone. 33W charging is insanely quick for under 9000 rupees.", date: "2026-05-02", sentiment: "Positive" }
    ]
  },

  // CATEGORY 2: Laptops & Computers
  {
    id: 4,
    name: "MacBook Air M3",
    brand: "Apple",
    category: "Laptops & Computers",
    price: 114900,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80",
    rating: 4.9,
    reviewCount: 15600,
    sentimentScore: 93,
    expertScore: 94,
    specs: {
      "Display": "13.6-inch Liquid Retina",
      "Processor": "Apple M3 (8-core)",
      "Battery": "Up to 18 hours wireless",
      "RAM & SSD": "16GB Unified / 512GB SSD",
      "Weight": "1.24 kg"
    },
    pros: ["Whisper-quiet fanless architectural elegance", "Stellar computing efficiency and battery", "Extremely portable and premium chassis"],
    cons: ["Only supports two external displays with lid closed", "Upgrades are very expensive in India"],
    buyUrl: "https://www.apple.com/in/macbook-air/",
    reviews: [
      { user: "Lina R.", rating: 5, text: "Insane battery life. I code all day and rarely plug it in.", date: "2026-05-01", sentiment: "Positive" }
    ]
  },
  {
    id: 41,
    name: "ASUS Zenbook 14 OLED",
    brand: "ASUS",
    category: "Laptops & Computers",
    price: 94990,
    image: "https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 1800,
    sentimentScore: 89,
    expertScore: 88,
    specs: {
      "Display": "14-inch 3K 120Hz OLED Touch",
      "Processor": "Intel Core Ultra 7 155H",
      "Battery": "75Whr battery life",
      "RAM & SSD": "16GB LPDDR5X / 1TB Gen 4 SSD",
      "Weight": "1.2 kg"
    },
    pros: ["Breath-taking 3K OLED screen with deep vibrant colors", "Intel AI-boosted Core Ultra 7 processor", "Military-grade durable light aluminum frame"],
    cons: ["Slight heat output on continuous heavy performance modes", "OLED screen reflects glare in ultra bright office settings"],
    buyUrl: "https://www.asus.com/in/",
    reviews: [
      { user: "Preeti S.", rating: 5, text: "The OLED screen is a absolute masterpiece for Netflix and video corrections.", date: "2026-04-18", sentiment: "Positive" }
    ]
  },
  {
    id: 42,
    name: "HP Pavilion 15",
    brand: "HP",
    category: "Laptops & Computers",
    price: 62490,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 4300,
    sentimentScore: 82,
    expertScore: 81,
    specs: {
      "Display": "15.6-inch FHD IPS anti-glare",
      "Processor": "AMD Ryzen 5 7530U",
      "Battery": "3-Cell 41Whr (Up to 7 hours)",
      "RAM & SSD": "16GB DDR4 / 512GB NVMe SSD",
      "Weight": "1.75 kg"
    },
    pros: ["Classy natural silver back design", "Very robust keyboard with dedicated numpad", "Very fast booting and daily responsive speed"],
    cons: ["Display color coverage is slightly dull (45% NTSC)", "Webcam takes average photos in candle light"],
    buyUrl: "https://www.hp.com/in-en/home.html",
    reviews: [
      { user: "Nitin J.", rating: 5, text: "Excellent for work and typing. Standard backlit keys are very tactile.", date: "2026-05-12", sentiment: "Positive" }
    ]
  },
  {
    id: 43,
    name: "Lenovo IdeaPad Slim 3",
    brand: "Lenovo",
    category: "Laptops & Computers",
    price: 36990,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=300&q=80",
    rating: 4.3,
    reviewCount: 5800,
    sentimentScore: 78,
    expertScore: 76,
    specs: {
      "Display": "15.6-inch Full HD (1920x1080) View",
      "Processor": "Intel Core i3-1215U",
      "Battery": "45Whr with Rapid Charge Boost",
      "RAM & SSD": "8GB Soldered LPDDR5 / 512GB SSD",
      "Weight": "1.55 kg"
    },
    pros: ["Extremely affordable, highly dependable under 40k budget option", "Whisper silent thermal cooling profile", "Physical camera privacy shutter sliding lock"],
    cons: ["RAM is soldered and cannot be expanded later", "Chassis is made of standard hard polycarbonate plastic"],
    buyUrl: "https://www.lenovo.com/in/en/",
    reviews: [
      { user: "Anil Patel", rating: 4, text: "Amazing budget buy for daily Excel sheet management and online classes. Very decent value in INR.", date: "2026-04-30", sentiment: "Positive" }
    ]
  },

  // CATEGORY 3: TVs & Monitors
  {
    id: 6,
    name: "LG OLED EVO C4 TV",
    brand: "LG",
    category: "TVs & Monitors",
    price: 149990,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=300&q=80",
    rating: 4.9,
    reviewCount: 4500,
    sentimentScore: 95,
    expertScore: 96,
    specs: {
      "Display Type": "OLED self-lit",
      "Resolution": "4K Ultra HD",
      "Refresh Rate": "144Hz",
      "Smart Platform": "webOS 24"
    },
    pros: ["Infinite contrast ratio and perfect black levels", "Four full HDMI 2.1 ports for premium console gaming", "Brighter EVO panel compared to previous specs"],
    cons: ["Slightly reflective glossy screen filter", "No native DTS audio support pass-through"],
    buyUrl: "https://www.lg.com/in",
    reviews: [
      { user: "Elena P.", rating: 5, text: "Breathtaking picture quality. Playing AAA games on this with a PS5 is pure heaven.", date: "2026-06-03", sentiment: "Positive" }
    ]
  },
  {
    id: 61,
    name: "Xiaomi Smart TV X Pro",
    brand: "Xiaomi",
    category: "TVs & Monitors",
    price: 32999,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 9400,
    sentimentScore: 84,
    expertScore: 82,
    specs: {
      "Display Size": "50-inch 4K HDR Panel",
      "Resolution": "3840 x 2160 pixels",
      "Speaker System": "40W output with Dolby Atmos",
      "OS / Launcher": "Google TV with PatchWall UI"
    },
    pros: ["Outstanding value: 50 inch 4K screen at just 33k", "PatchWall recommendations aggregates live channels beautifully", "Extremely loud 40W sound speakers output"],
    cons: ["Minor shadow vignetting around far screen corners", "Slightly reflective screen under overhead lamps"],
    buyUrl: "https://www.mi.com/in/",
    reviews: [
      { user: "Sanjay D.", rating: 5, text: "Excellent picture and sound. Truly a value king for living rooms.", date: "2026-04-12", sentiment: "Positive" }
    ]
  },
  {
    id: 62,
    name: "OnePlus TV 32 Y1S",
    brand: "OnePlus",
    category: "TVs & Monitors",
    price: 13999,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 16800,
    sentimentScore: 80,
    expertScore: 78,
    specs: {
      "Display Size": "32-inch HD Ready Edge LED",
      "Speaker System": "20W speakers with Dolby Audio",
      "Operating System": "Android Smart TV 11",
      "Connectivity": "2x HDMI, 2x USB, Dual Band WiFi"
    },
    pros: ["Extremely budget friendly option under 14k INR", "Bezel-less gorgeous modern display design", "Dual-band WiFi supports super stable YouTube feeds"],
    cons: ["Only HD ready resolution (not Full HD)", "Only 8GB internal storage for apps"],
    buyUrl: "https://www.oneplus.in/",
    reviews: [
      { user: "Ravi Shankar", rating: 5, text: "Perfect size for a guest bedroom or small kitchen. Android TV is very friendly.", date: "2026-05-10", sentiment: "Positive" }
    ]
  },

  // CATEGORY 4: Audio & Headphones
  {
    id: 8,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Audio & Headphones",
    price: 29990,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 18900,
    sentimentScore: 91,
    expertScore: 93,
    specs: {
      "Type": "Over-Ear Wireless",
      "ANC": "Dual Processor noise canceling",
      "Battery Life": "Up to 30 hours",
      "Bluetooth": "v5.2"
    },
    pros: ["Supreme active noise canceling efficacy", "Feather-light ergonomic headband comfort", "Crystal-clear microphone array for phone calls"],
    cons: ["Headphones do not fold up completely (hardshell case is bulky)", "Subtle leatherette padding is warm in summer months"],
    buyUrl: "https://www.sony.co.in/",
    reviews: [
      { user: "Oliver P.", rating: 5, text: "The ANC is spooky quiet. Perfect for daily metro commutes in Delhi.", date: "2026-06-01", sentiment: "Positive" }
    ]
  },
  {
    id: 81,
    name: "OnePlus Buds Pro 3",
    brand: "OnePlus",
    category: "Audio & Headphones",
    price: 11999,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 3200,
    sentimentScore: 90,
    expertScore: 88,
    specs: {
      "Type": "Truly Wireless Earbuds",
      "ANC": "Up to 50dB Smart Adaptive ANC",
      "Battery Life": "Up to 43 hours total",
      "Drivers": "Dual Drivers Dynaudio tuning"
    },
    pros: ["Elegant faux-leather premium lid finish", "Exceptional dual-driver micro-detail and sub-bass", "Ultra Quick-Charge: 10 mins yields 5 hours playback"],
    cons: ["Companion app required to adjust personal EQ preferences", "Spatial audio tracking has minor latency during gaming"],
    buyUrl: "https://www.oneplus.in/",
    reviews: [
      { user: "Sameer V.", rating: 5, text: "Absolute best-sounding wireless earbuds under 15k INR.", date: "2026-06-03", sentiment: "Positive" }
    ]
  },
  {
    id: 82,
    name: "OnePlus Buds 3",
    brand: "OnePlus",
    category: "Audio & Headphones",
    price: 5499,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 6500,
    sentimentScore: 86,
    expertScore: 84,
    specs: {
      "Type": "Truly Wireless Buds",
      "ANC": "49dB Active Noise Cancellation",
      "Battery Life": "Up to 44 hours total battery",
      "Drivers": "10.4mm + 6mm Dual Dynamic Drivers"
    },
    pros: ["Excellent sliding touch-pads to adjust volume", "Clear deep dual-driver punchy bass", "Very lightweight ear pieces (~4.8g)"],
    cons: ["ANC struggles in heavy traffic noise", "Slightly standard plastic case design"],
    buyUrl: "https://www.oneplus.in/",
    reviews: [
      { user: "Suresh P.", rating: 5, text: "Dual drivers for 5.5k rupees is insane worth. Best budget buds on the market right now.", date: "2026-05-15", sentiment: "Positive" }
    ]
  },
  {
    id: 83,
    name: "boAt Airdopes 141",
    brand: "boAt",
    category: "Audio & Headphones",
    price: 1299,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=300&q=80",
    rating: 4.2,
    reviewCount: 45000,
    sentimentScore: 78,
    expertScore: 75,
    specs: {
      "Type": "In-Ear Buds",
      "ANC / ENx": "Environmental Noise Cancellation for calls",
      "Battery Life": "Up to 42 hours total playback",
      "Drivers": "8mm Dynamic signature drivers"
    },
    pros: ["Super pocket-friendly, affordable price card for everyone", "Enormous 42-hour composite battery lifecycle", "ASAP Fast Charge: 5 mins gets 75 mins run"],
    cons: ["Sound profile is heavily biased towards extreme treble and bass", "Older Bluetooth v5.1 protocol"],
    buyUrl: "https://www.boat-lifestyle.com/",
    reviews: [
      { user: "Manish K.", rating: 5, text: "Crazy bass and very cheap! Best rough-use budget option.", date: "2026-06-10", sentiment: "Positive" }
    ]
  },

  // CATEGORY 5: Cameras & Photography
  {
    id: 11,
    name: "Sony Alpha 7 IV",
    brand: "Sony",
    category: "Cameras & Photography",
    price: 219990,
    image: "https://images.unsplash.com/photo-1520390138845-1264a5c5201a?auto=format&fit=crop&w=300&q=80",
    rating: 4.9,
    reviewCount: 8200,
    sentimentScore: 94,
    expertScore: 95,
    specs: {
      "Sensor": "33MP Full-Frame Exmor R CMOS",
      "Stabilization": "5.5-stop 5-axis IBIS",
      "Video Capability": "4K at 60p, 10-bit 4:2:2"
    },
    pros: ["Unrivaled real-time autofocus tracking in India", "Superb full-frame low light high-ISO performance", "Fully articulating screen layout for video blogging"],
    cons: ["Chunky body style", "Menus are highly complex was difficult for amateurs"],
    buyUrl: "https://www.sony.co.in/",
    reviews: [
      { user: "Chris L.", rating: 5, text: "This camera never misses focus. Absolute workhorse for wedding photographers in Mumbai.", date: "2026-05-30", sentiment: "Positive" }
    ]
  },

  // CATEGORY 6: Gaming & Consoles
  {
    id: 12,
    name: "PlayStation 5 Slim",
    brand: "Sony",
    category: "Gaming & Consoles",
    price: 54990,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 9400,
    sentimentScore: 90,
    expertScore: 89,
    specs: {
      "GPU": "Custom AMD RDNA 2 Graphics",
      "Storage": "1TB Custom NVMe SSD",
      "Resolution": "Up to 4K resolution"
    },
    pros: ["30% smaller volume footprint than original model", "Thriving library of legendary first-party games", "Includes standard physical disc tray slot"],
    cons: ["Extremely expensive game discs in India", "Included plastic horizontal stand is minor"],
    buyUrl: "https://www.playstation.com/en-in/",
    reviews: [
      { user: "Tariq H.", rating: 5, text: "Unbelievable details. Best console available in India of this time.", date: "2026-06-02", sentiment: "Positive" }
    ]
  },

  // CATEGORY 7: Home Appliances
  {
    id: 14,
    name: "Dyson V15 Detect",
    brand: "Dyson",
    category: "Home Appliances",
    price: 65900,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 8900,
    sentimentScore: 88,
    expertScore: 91,
    specs: {
      "Suction Power": "240 AW cyclone suction",
      "Laser Sensor": "Illuminates microscopic dust",
      "Battery Life": "Up to 60 minutes ECO"
    },
    pros: ["Laser reveals completely hidden floor hair and dirt", "Auto-adjusts suction power based on floor density", "Piezo sensor tracks and lists particles on LCD"],
    cons: ["Premium price point for a vacuum", "Dust canister trigger release can feel stiff"],
    buyUrl: "https://www.dyson.in/",
    reviews: [
      { user: "Alice H.", rating: 5, text: "The green laser is a gamechanger. I can clearly see all dust now.", date: "2026-04-18", sentiment: "Positive" }
    ]
  },
  {
    id: 142,
    name: "Crompton SilentPro Table Fan",
    brand: "Crompton",
    category: "Home Appliances",
    price: 3499,
    image: "https://images.unsplash.com/photo-1618944847023-38aa001235f0?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 8600,
    sentimentScore: 84,
    expertScore: 81,
    specs: {
      "Type": "Durable High Speed Table Fan",
      "Motor": "55W SilentPro High-Speed Copper Motor",
      "Speed Range": "Up to 1350 RPM",
      "Size": "400mm swing layout size"
    },
    pros: ["Consumes only 55 watts while blowing excellent air draft", "Highly whisper-quiet sound profile under normal loads", "2 years warranty back coverage in India"],
    cons: ["Constructed of highly rigid ABS plastic material", "Speed switches do not include a remote"],
    buyUrl: "https://www.crompton.co.in/",
    reviews: [
      { user: "Nandini R.", rating: 5, text: "Truly quiet! Perfect for cooling side tables while reading books at night.", date: "2026-05-18", sentiment: "Positive" }
    ]
  },

  // CATEGORY 8: Kitchen Appliances
  {
    id: 15,
    name: "Philips Airfryer HD9200",
    brand: "Philips",
    category: "Kitchen Appliances",
    price: 8990,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 4100,
    sentimentScore: 88,
    expertScore: 86,
    specs: {
      "Power": "1400 Watts",
      "Capacity": "4.1 Liters volume",
      "Technology": "Rapid Air starfish plate"
    },
    pros: ["Fries food with up to 90% less oil", "Perfect for crisping Indian samosas and pakoras quickly", "Super easy non-stick basket wash"],
    cons: ["Slightly shorter cable length", "Manual ticks are purely mechanical without digital display"],
    buyUrl: "https://www.philips.co.in/",
    reviews: [
      { user: "Karan Johar", rating: 5, text: "Makes fat-free frying actually possible! Best for low-calorie Indian snacks.", date: "2026-05-18", sentiment: "Positive" }
    ]
  },
  {
    id: 151,
    name: "Prestige Iris Mixer Grinder",
    brand: "Prestige",
    category: "Kitchen Appliances",
    price: 4200,
    image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 22100,
    sentimentScore: 80,
    expertScore: 82,
    specs: {
      "Motor": "750 Watts pure copper motor",
      "Jars Included": "3 stainless steel jars + 1 juicer jar",
      "Speeds": "3 speed controls"
    },
    pros: ["Handles robust Indian wet idli batter grinding easily", "Extremely powerful 750W peak motor output", "Affordable pricing with 2-year warranty"],
    cons: ["Creates significant noise at speed setting 3", "First-time motor brush use emits slight burning scent"],
    buyUrl: "https://www.prestigeconstructions.com/",
    reviews: [
      { user: "Neeta V.", rating: 4, text: "Perfect for grinding hard Indian masalas. The jars are of good stainless steel.", date: "2026-04-12", sentiment: "Positive" }
    ]
  },
  {
    id: 152,
    name: "Pigeon by Stovekraft Pressure Cooker",
    brand: "Pigeon",
    category: "Kitchen Appliances",
    price: 1399,
    image: "https://images.unsplash.com/photo-1588854417127-ef12165a8df?auto=format&fit=crop&w=300&q=80",
    rating: 4.3,
    reviewCount: 34000,
    sentimentScore: 78,
    expertScore: 74,
    specs: {
      "Capacity": "3 Liters volume capacity",
      "Material": "Virgin aluminum with premium metallic sheen",
      "Base Type": "Induction and Gas stovetop friendly"
    },
    pros: ["Extremely affordable, highly crucial budget staple of every Indian kitchen", "Safety valve release mechanism handles expansion safely", "Ergonomic lock handle grip stays cool"],
    cons: ["Gasket needs replacement after long periods of daily heavy cooking", "Virgin aluminum can discolor slightly over turmeric"],
    buyUrl: "https://pigeonappliances.com/",
    reviews: [
      { user: "Gita Dev", rating: 5, text: "Excellent cooker! Handily cooks dhal and rice in under 10 minutes. Widespread spare parts are very easily available.", date: "2026-05-18", sentiment: "Positive" }
    ]
  },

  // CATEGORY 9: Fashion & Footwear
  {
    id: 16,
    name: "Adidas UltraBoost Running",
    brand: "Adidas",
    category: "Fashion & Footwear",
    price: 18999,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 14500,
    sentimentScore: 90,
    expertScore: 86,
    specs: {
      "Midsole": "Boost cushioning",
      "Upper": "Primeknit stretch knit web",
      "Outsole": "Continental rubber grip"
    },
    pros: ["Superb cushion return for street walks or running", "Cool breathable knit upper ideal for Indian summer"],
    cons: ["Premium pricing segment"],
    buyUrl: "https://www.adidas.co.in/",
    reviews: [
      { user: "Vijay", rating: 5, text: "Amazing luxury level running comfort. Excellent wear on absolute concrete.", date: "2026-05-18", sentiment: "Positive" }
    ]
  },

  // CATEGORY 10: Beauty & Skincare
  {
    id: 17,
    name: "Kama Ayurveda Kumkumadi Serum",
    brand: "Kama Ayurveda",
    category: "Beauty & Skincare",
    price: 8995,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 4200,
    sentimentScore: 85,
    expertScore: 87,
    specs: {
      "Skin Concern": "Pigmentation, anti-aging, brightness",
      "Actives": "Pure Saffron, Sandalwood oil extracts",
      "Formulation": "100% natural Ayurvedic oil base"
    },
    pros: ["Reduces dark spots and pigmentation naturally", "Gives excellent night glow over premium herbs", "No preservatives, chemicals or paraben"],
    cons: ["Saffron-heavy premium high price tag", "Initially heavy for oily acne-prone skin types"],
    buyUrl: "https://www.kamaayurveda.in/",
    reviews: [
      { user: "Priya V.", rating: 5, text: "A magical oil for healthy night skin care. Reduced all my pigmentation spots completely.", date: "2026-04-10", sentiment: "Positive" }
    ]
  },
  {
    id: 171,
    name: "Dot & Key Cica Niacinamide Serum",
    brand: "Dot & Key",
    category: "Beauty & Skincare",
    price: 499,
    image: "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 8200,
    sentimentScore: 86,
    expertScore: 83,
    specs: {
      "Skin Concern": "Acne scars, active pimples, sebum control",
      "Actives": "10% Niacinamide + Cica soothing extract",
      "Texture": "Ultra-light water-based gel serum"
    },
    pros: ["Fades dark stubborn acne marks beautifully", "Super affordable and chemical-free budget skincare", "Feels like water, absolutely non-sticky in humid climate"],
    cons: ["Niacinamide might cause minor purging on first-time users", "Requires consistent use of 4 weeks to show visible healing"],
    buyUrl: "https://www.dotandkey.com/",
    reviews: [
      { user: "Sonalika M.", rating: 5, text: "Excellent budget serum! Cleared all my summer forehead acne in two weeks flat.", date: "2026-05-30", sentiment: "Positive" }
    ]
  },
  {
    id: 172,
    name: "Mamaearth Onion Hair Fall Control Oil",
    brand: "Mamaearth",
    category: "Beauty & Skincare",
    price: 399,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=300&q=80",
    rating: 4.3,
    reviewCount: 16400,
    sentimentScore: 82,
    expertScore: 80,
    specs: {
      "Focus Area": "Hair fall reduction, root strengthening",
      "Actives": "Onion seed oil extract + Redensyl compound",
      "Sulphate Free": "Yes, natural toxin-free ingredients"
    },
    pros: ["Reduces severe hair fall by strengthening follicle roots", "Comes with a direct hair applicator comb attachment", "Pleasant perfume overrides the pungent natural onion scent"],
    cons: ["Slightly greasy if you leave it on for more than 24 hours", "Takes minimum 1 month of regular alternate-day use"],
    buyUrl: "https://mamaearth.in/",
    reviews: [
      { user: "Tarun Kumar", rating: 5, text: "Saves hair fall during high-stress exam months! Very useful combing syringe nozzle.", date: "2026-04-12", sentiment: "Positive" }
    ]
  },
  {
    id: 173,
    name: "Biotique Bio Dandelion Glow Serum",
    brand: "Biotique",
    category: "Beauty & Skincare",
    price: 249,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=300&q=80",
    rating: 4.2,
    reviewCount: 18200,
    sentimentScore: 79,
    expertScore: 76,
    specs: {
      "Formulation": "Pure Ayurvedic botanical extracts",
      "Main Actives": "Dandelion flower, Nutmeg oil, Vitamin E",
      "Skin Type": "Suitable for all skin types"
    },
    pros: ["Extremely pocket friendly and cheap price ticket (under 250 INR)", "100% natural, preservative-free formula", "Provides a quick refreshing glow hydration"],
    cons: ["Fragrance is quite strong herbs aromatic", "Glass dropper bottle requires careful handling"],
    buyUrl: "https://www.biotique.com/",
    reviews: [
      { user: "Pooja G.", rating: 4, text: "Excellent natural lotion for teenagers. Hydrates skin without leaving a heavy paste.", date: "2026-05-14", sentiment: "Positive" }
    ]
  },

  // CATEGORY 11: Fitness & Sports
  {
    id: 18,
    name: "beatXP Bolt Deep Tissue Massage Gun",
    brand: "beatXP",
    category: "Fitness & Sports",
    price: 1999,
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 11100,
    sentimentScore: 82,
    expertScore: 80,
    specs: {
      "Speeds": "6 adjustable levels",
      "Motor": "Brushless quiet motor",
      "Battery": "4000 mAh"
    },
    pros: ["Extremely pocket-friendly and affordable budget massage tool", "Sturdy battery backup yields up to 4 hours active run", "Eases post-workout soreness instantly"],
    cons: ["Plastic shell feels slightly lightweight", "Doesn't come with hard zip carrier case"],
    buyUrl: "https://www.beatxp.com/",
    reviews: [
      { user: "Ravi Teja", rating: 5, text: "Absolutely awesome budget recovery massage gun! Worth every single rupee.", date: "2026-05-11", sentiment: "Positive" }
    ]
  },
  {
    id: 181,
    name: "Boldfit Premium NBR Yoga Mat",
    brand: "Boldfit",
    category: "Fitness & Sports",
    price: 899,
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 15400,
    sentimentScore: 89,
    expertScore: 84,
    specs: {
      "Thickness": "10mm thick high density cushion padding",
      "Material": "Eco-friendly non-toxic NBR rubber mesh",
      "Addon": "Includes free carrying strap"
    },
    pros: ["Superb double-sided non-slip traction and support", "Thick 10mm layout fully protects knees during hard planks", "Sweat-resistant and highly water-washable surface"],
    cons: ["Initially emits a minor foam rubber scent when unpacked", "Slightly bulky to carry when rolled up tight"],
    buyUrl: "https://www.boldfit.in/",
    reviews: [
      { user: "Kiran R.", rating: 5, text: "Best budget yoga mat! My knees don't ache at all now thanks to the 10mm padding.", date: "2026-04-20", sentiment: "Positive" }
    ]
  },
  {
    id: 182,
    name: "Decathlon Quechua Hiking Backpack NH100",
    brand: "Decathlon",
    category: "Fitness & Sports",
    price: 499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 42000,
    sentimentScore: 92,
    expertScore: 85,
    specs: {
      "Volume Capacity": "10 Liters standard compartment",
      "Material": "Rugged tear-resistant dual polyester threads",
      "Pockets": "1 main pocket, 1 zippered outer pouch"
    },
    pros: ["Unbeatable Decathlon quality for just 499 INR", "Ultra-lightweight (~140g) and highly compact", "Includes comfortable back foam support cushions"],
    cons: ["Only 10L size capacity (cannot fit large water jugs or heavy clothes)", "Not fully waterproof (will soak in heavy monsoon rains)"],
    buyUrl: "https://www.decathlon.in/",
    reviews: [
      { user: "Arjun S.", rating: 5, text: "I have used this backpack for two years daily. It never tears. Perfect tiny bag for trekking or cycling.", date: "2026-05-18", sentiment: "Positive" }
    ]
  },
  {
    id: 183,
    name: "Flexnest Smart Adjustable Dumbbells",
    brand: "Flexnest",
    category: "Fitness & Sports",
    price: 14999,
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 1600,
    sentimentScore: 91,
    expertScore: 89,
    specs: {
      "Type": "Custom Dial Selector Adjustable Dumbbell Set",
      "Weight Range": "2.5 kg to 24 kg per dumbbell",
      "Plates": "Hard-coated durable steel plates"
    },
    pros: ["Replaces 15 separate pairs of dumbbells, saving enormous space in apartments", "Insanely quick weight switching dialing dial", "Excellent textured non-slip steel handle grip"],
    cons: ["Premium price bracket in India", "Dumbbell handles are long and block some joint flexes"],
    buyUrl: "https://theflexnest.com/",
    reviews: [
      { user: "Devansh G.", rating: 5, text: "Excellent for home gym. Dial mechanism is very smooth and locks plate securely.", date: "2026-03-30", sentiment: "Positive" }
    ]
  },

  // CATEGORY 12: Automobiles & Accessories
  {
    id: 19,
    name: "70mai Pro Plus+ A500S Dash Cam",
    brand: "70mai",
    category: "Automobiles & Accessories",
    price: 8999,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 6200,
    sentimentScore: 92,
    expertScore: 88,
    specs: {
      "Resolution": "2.7K Ultra HD",
      "Channels": "Dual Front & Rear",
      "Display": "2.0 inch IPS Screen",
      "Sensor": "Sony IMX335 Sensor"
    },
    pros: ["Crystal-clear license plate capture in dark night", "Dual camera coverage provides complete proof on Indian roads", "Sturdy mobile app connection makes exports simple"],
    cons: ["Sucks battery flat in parking monitor mode unless hardwired", "Suction sticker is non-reusable once applied"],
    buyUrl: "https://70mai.co.in/",
    reviews: [
      { user: "Mayur G.", rating: 5, text: "Essential item for driving in India. The video detail is pristine day and night.", date: "2026-03-12", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 8999, rating: "4.5★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 9299, rating: "4.3★", delivery: "Free delivery in 2 days", link: "https://www.flipkart.com" },
      { store: "Reliance Digital", price: 9499, rating: "4.2★", delivery: "Store pickup available", link: "https://www.reliancedigital.in" }
    ]
  },
  {
    id: 191,
    name: "Qubo Smart Dash Cam Pro",
    brand: "Qubo",
    category: "Automobiles & Accessories",
    price: 3799,
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 4500,
    sentimentScore: 84,
    expertScore: 81,
    specs: {
      "Resolution": "1080p Full HD",
      "Lens": "140 Degree Wide Angle",
      "Connectivity": "Wi-Fi App Support",
      "Processor": "Sigmastar Chipset"
    },
    pros: ["Best budget entry-level dash cam with voice commands", "Made in India with top-tier customer service coverage", "Extremely compact size fits hidden behind rearview mirror"],
    cons: ["1080p resolution makes reading remote license plates tricky at night", "Uses Micro USB port instead of modern USB-C interface"],
    buyUrl: "https://www.quboworld.com/",
    reviews: [
      { user: "Rahul T.", rating: 4, text: "Perfect entry level dash cam. Setup was less than 5 minutes. App works flawlessly.", date: "2026-05-15", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 3799, rating: "4.3★", delivery: "Free delivery in 2 days", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 3999, rating: "4.1★", delivery: "Free delivery in 3 days", link: "https://www.flipkart.com" }
    ]
  },
  {
    id: 192,
    name: "Saregama Carvaan Car Air Purifier",
    brand: "Saregama",
    category: "Automobiles & Accessories",
    price: 1999,
    image: "https://images.unsplash.com/photo-1585837575652-267c0ee10015?auto=format&fit=crop&w=300&q=80",
    rating: 4.3,
    reviewCount: 1800,
    sentimentScore: 82,
    expertScore: 79,
    specs: {
      "Filter Type": "True HEPA H13 Filter",
      "Noise Level": "Less than 30dB Silent",
      "Coverage": "Entire compact car cabin",
      "Speed Modes": "3 Adjustable levels"
    },
    pros: ["Removes fine dust and PM2.5 particles from dusty Indian air", "Very sleek aluminum alloy frame fits standard cup holders", "Includes subtle lavender oil scent patch for cabin fragrance"],
    cons: ["Needs replacement HEPA filter card every 4 months on heavy use", "No digital real-time air quality index display reader"],
    buyUrl: "https://www.saregama.com/",
    reviews: [
      { user: "Meera S.", rating: 5, text: "Truly keeps interior air clean. Visible dust in cabin is significantly less now.", date: "2026-04-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 1999, rating: "4.1★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Myntra", price: 2199, rating: "4.0★", delivery: "Delivery in 3 days", link: "https://www.myntra.com" }
    ]
  },
  {
    id: 193,
    name: "TUSA High Power Car Vacuum Cleaner",
    brand: "TUSA",
    category: "Automobiles & Accessories",
    price: 2499,
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 3200,
    sentimentScore: 88,
    expertScore: 84,
    specs: {
      "Suction Power": "5000 Pa Strong Suction",
      "Cable Length": "4 meters 12V adapter",
      "Filter": "Washable HEPA Steel Filter",
      "Weight": "650 grams lightweight"
    },
    pros: ["Extremely long electrical cord easily reaches the back car boot space", "Suction power sucks up hard micro-pebbles and dry street mud", "Comes with standard extension nozzle brushes for small crevices"],
    cons: ["Wired direct to car cigarette lighter receptacle only", "Can warm up slightly after 15 minutes of non-stop usage"],
    buyUrl: "https://www.tusaindia.com/",
    reviews: [
      { user: "Rajesh K.", rating: 5, text: "Must have tool for car owners! Makes cleaning biscuit crumbs so simple.", date: "2026-05-20", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 2499, rating: "4.4★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Croma Store", price: 2699, rating: "4.2★", delivery: "Free store pickup", link: "https://www.croma.com" }
    ]
  },

  // CATEGORY 13: Books & E-readers
  {
    id: 20,
    name: "Kindle Paperwhite Signature",
    brand: "Amazon",
    category: "Books & E-readers",
    price: 17999,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 16200,
    sentimentScore: 92,
    expertScore: 90,
    specs: {
      "Display": "6.8-inch e-Ink Paperwhite",
      "Storage": "32GB",
      "Waterproofing": "IPX8 waterproof rated",
      "Charging": "Wireless & USB-C"
    },
    pros: ["Beautiful warmth filter reduces visual eye-strain completely", "Dead-simple wireless battery charging convenience", "Outstanding waterproof rating makes reading in hot tubs safe"],
    cons: ["Slick plastic back casing is prone to fingerprint grease", "No physical page-turn click buttons"],
    buyUrl: "https://www.amazon.in/",
    reviews: [
      { user: "Fiona J.", rating: 5, text: "I read every night in bed and the auto warm light is amazing.", date: "2026-06-03", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 17999, rating: "4.8★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" }
    ]
  },
  {
    id: 201,
    name: "Kindle 11th Gen Standard",
    brand: "Amazon",
    category: "Books & E-readers",
    price: 9999,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 8900,
    sentimentScore: 88,
    expertScore: 85,
    specs: {
      "Display": "6-inch glare-free e-Ink",
      "Storage": "16GB",
      "Battery Life": "Up to 6 weeks standard",
      "Weight": "158 grams featherweight"
    },
    pros: ["Incredibly light weight and fits in jeans pocket easily", "Super clear 300 PPI reading resolution", "Highly affordable e-reader introductory pricing"],
    cons: ["No automatic screen warmth controls (only cool back-ambient LEDs)", "Not waterproof; keep away from heavy outdoor downpours"],
    buyUrl: "https://www.amazon.in/",
    reviews: [
      { user: "Ananya R.", rating: 5, text: "Perfect size! I can read during train commute with one hand effortlessly.", date: "2026-05-12", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 9999, rating: "4.6★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" }
    ]
  },
  {
    id: 202,
    name: "Kobo Clara 2E E-Reader",
    brand: "Kobo",
    category: "Books & E-readers",
    price: 12499,
    image: "https://images.unsplash.com/photo-1610116306796-6ebd3051c3d8?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 2100,
    sentimentScore: 86,
    expertScore: 84,
    specs: {
      "Display": "6-inch ComfortLight PRO",
      "Waterproof": "IPX8 Waterproof Certified",
      "Eco-friendly": "Ocean-bound recycled plastics",
      "Storage": "16GB"
    },
    pros: ["Direct native support for EPUB formats without conversion", "ComfortLight adjusts warm orange levels perfectly for reading in dark", "Highly responsive tactile page swipe gestures"],
    cons: ["Kobo Indian bookstore catalogue is slightly limited compared to Kindle Link", "Syncing books wirelessly can be slightly slow on rich PDFs"],
    buyUrl: "https://www.kobo.com/",
    reviews: [
      { user: "Vignesh S.", rating: 4, text: "Excellent alternative to Kindle. Pocket integrations are fantastic to read saved online blogs.", date: "2026-04-20", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Kobo India Store", price: 12499, rating: "4.4★", delivery: "Standard delivery in 3 days", link: "https://www.kobo.com/" },
      { store: "Reliance Digital", price: 12999, rating: "4.2★", delivery: "Free shipping available", link: "https://www.reliancedigital.in" }
    ]
  },
  {
    id: 203,
    name: "The Psychology of Money (Paperback)",
    brand: "Morgan Housel",
    category: "Books & E-readers",
    price: 299,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=300&q=80",
    rating: 4.9,
    reviewCount: 55000,
    sentimentScore: 96,
    expertScore: 92,
    specs: {
      "Pages": "252 pages printed book",
      "Publisher": "Jaico Publishing House India",
      "Language": "English Standard Edition",
      "Cover Type": "Soft Paperback Cover"
    },
    pros: ["Legendary financial wisdom explained in highly readable prose", "Excellent quality paperback print with crisp clean typography", "Indispensable life-guideline for budget builders or stock investors"],
    cons: ["Physical book requires shelving space and collects desk dust", "Cover edges can crease easily in tightly-packed backpacks"],
    buyUrl: "https://www.amazon.in/",
    reviews: [
      { user: "Suresh M.", rating: 5, text: "Changed how I view savings. Read this within 3 days flat, highly recommended.", date: "2026-06-01", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in Store", price: 299, rating: "4.9★", delivery: "Free delivery tomorrow with prime", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 349, rating: "4.7★", delivery: "Standard shipping in 3 days", link: "https://www.flipkart.com" }
    ]
  },

  // CATEGORY 14: Toys & Kids
  {
    id: 21,
    name: "LEGO Star Wars Millennium Falcon",
    brand: "LEGO",
    category: "Toys & Kids",
    price: 14999,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 7100,
    sentimentScore: 94,
    expertScore: 88,
    specs: {
      "Age rating": "9 years and up",
      "Piece Count": "1,351 bricks",
      "Model Dimensions": "14cm x 44cm x 32cm",
      "Theme": "Star Wars Franchise"
    },
    pros: ["Highly movie-accurate details inside and outside", "Interiors are fully modular and highly playable", "Extremely robust build structure; won't snap apart easily"],
    cons: ["Large amount of grey stick layouts can feel monotonous", "Requires wide dust-free shelf space"],
    buyUrl: "https://www.lego.com/en-in",
    reviews: [
      { user: "Gavin E.", rating: 5, text: "Built this with my 10-year-old son; instructions are genius.", date: "2026-05-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "LEGO India", price: 14999, rating: "4.9★", delivery: "Free delivery in 2 days", link: "https://www.lego.com/en-in" },
      { store: "Hamleys Store", price: 15499, rating: "4.7★", delivery: "Free in-store pickup", link: "https://www.hamleys.in" }
    ]
  },
  {
    id: 211,
    name: "LEGO Classic Creative Bricks Tub",
    brand: "LEGO",
    category: "Toys & Kids",
    price: 3499,
    image: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 11200,
    sentimentScore: 91,
    expertScore: 86,
    specs: {
      "Piece Count": "790 multicolored blocks",
      "Storage": "Toy-brick shaped plastic storage box",
      "Ages": "4 years and up",
      "Colors": "33 vibrant brick colors"
    },
    pros: ["Unlocks infinite creative potential with vast brick assortments", "Includes premium durable plastic container to make cleaning easy", "Flawless piece tolerances lock and click with absolute ease"],
    cons: ["Overturning entire tub creates deep clanking floor noise", "Extremely painful if stepped on with bare feet at night"],
    buyUrl: "https://www.lego.com/en-in",
    reviews: [
      { user: "Nisha J.", rating: 5, text: "Excellent storage box. Keeps our living room clear of loose lego pieces.", date: "2026-05-24", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 3499, rating: "4.8★", delivery: "Free express delivery", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 3690, rating: "4.6★", delivery: "Free delivery in 3 days", link: "https://www.flipkart.com" }
    ]
  },
  {
    id: 212,
    name: "Shifu Orboot Earth Smart AR Globe",
    brand: "PlayShifu",
    category: "Toys & Kids",
    price: 2199,
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 6100,
    sentimentScore: 89,
    expertScore: 85,
    specs: {
      "Technology": "Augmented Reality App Control",
      "Ideal Age": "4 to 12 Years Old",
      "Interactions": "400+ Highlights & 1000+ World Facts",
      "Box Includes": "Globe, Stamp, Passport, Stickers"
    },
    pros: ["Makes learning geography, wildlife, and cultures highly fun", "Sensational interactive 3D AR models hover over mobile screen", "Fosters fantastic analytical curiosity in toddlers"],
    cons: ["Completely relies on possessing a smart tablet or smartphone device", "No printed physical country labels directly on globe face"],
    buyUrl: "https://playshifu.com/",
    reviews: [
      { user: "Pranav D.", rating: 5, text: "My daughter spends hours scanning the globe! Great alternative to silly games.", date: "2026-04-12", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 2199, rating: "4.6★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "FirstCry Store", price: 2299, rating: "4.5★", delivery: "Free shipping available", link: "https://www.firstcry.com" }
    ]
  },
  {
    id: 213,
    name: "Rowan Remote Control Monster Truck 1:18",
    brand: "Rowan",
    category: "Toys & Kids",
    price: 1299,
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=300&q=80",
    rating: 4.3,
    reviewCount: 3800,
    sentimentScore: 80,
    expertScore: 78,
    specs: {
      "Scale Size": "1:18 Scale High Performance",
      "Top Speed": "Up to 15 km/h over trail",
      "Power": "Rechargeable battery pack + USB Charger",
      "Control Radio": "2.4GHz Anti-interference Remote"
    },
    pros: ["Sturdy thick suspension shocks absorb tumble falls smoothly", "Oversized knobby rubber wheels scale carpets and yard grass easily", "Highly competitive price tag for battery-included setups"],
    cons: ["Battery charging block takes 2 hours for a 15 min run limit", "Internal remote controller plastics are lightweight"],
    buyUrl: "https://www.firstcry.com",
    reviews: [
      { user: "Amit S.", rating: 4, text: "Super fun fast car. Survived multiple concrete head-on wall crashes already.", date: "2026-05-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "FirstCry", price: 1299, rating: "4.3★", delivery: "Delivery in 3 days", link: "https://www.firstcry.com" },
      { store: "Flipkart", price: 1399, rating: "4.1★", delivery: "Standard delivery", link: "https://www.flipkart.com" }
    ]
  },

  // CATEGORY 15: Furniture & Home Decor
  {
    id: 22,
    name: "Featherlite Helix Ergonomic Chair",
    brand: "Featherlite",
    category: "Furniture & Home Decor",
    price: 15900,
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 3200,
    sentimentScore: 88,
    expertScore: 85,
    specs: {
      "Upholstery": "High tension cooling mesh weave",
      "Lumbar Support": "Independent lumbar curve",
      "Adjustability": "3D armrests, seat slide",
      "Base Style": "Heavy duty nylon caster stars"
    },
    pros: ["Highly reputable Indian office chair ergonomically perfect", "Very breathable mesh reduces sweat beautifully", "Top-tier value for home office setups"],
    cons: ["Nylon base model is less shiny than premium polished aluminum"],
    buyUrl: "https://www.featherliteinfra.co.in/",
    reviews: [
      { user: "Marcus J.", rating: 5, text: "Completely saved my posture. Highly customizable support.", date: "2026-05-24", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Featherlite Store", price: 15900, rating: "4.7★", delivery: "Free home delivery & assembly", link: "https://www.featherliteinfra.co.in/" },
      { store: "Amazon.in", price: 16499, rating: "4.4★", delivery: "Delivery in 3 days", link: "https://www.amazon.in" }
    ]
  },
  {
    id: 221,
    name: "Wakefit Orthopedic Memory Foam Mattress",
    brand: "Wakefit",
    category: "Furniture & Home Decor",
    price: 9499,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 22500,
    sentimentScore: 91,
    expertScore: 88,
    specs: {
      "Mattress Dimensions": "72 x 60 Queen (6 inches)",
      "Foam Layout": "Memory Foam + High Resilience base Support",
      "Warranty Policy": "10 Year India Warranty Coverage",
      "Firmness Quality": "Medium Firm (Optimized for Spine)"
    },
    pros: ["Contours perfectly to spine curves, ending morning muscle stiff pains", "Excellent zero partner motion disruption transfers across foam", "Includes zipper-removable machine washable mesh casing cover"],
    cons: ["Retains small amounts of ambient body heat in extreme summer", "Requires a full day of idle room rest to expand completely"],
    buyUrl: "https://www.wakefit.co/",
    reviews: [
      { user: "Ritu P.", rating: 5, text: "Best mattress bought online. Firm back support but feels highly luxurious.", date: "2026-05-20", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Wakefit Store", price: 9499, rating: "4.8★", delivery: "Free home delivery in 2 days", link: "https://www.wakefit.co/" },
      { store: "Amazon.in", price: 9799, rating: "4.6★", delivery: "Free delivery under 3 days", link: "https://www.amazon.in" }
    ]
  },
  {
    id: 222,
    name: "Wipro Garnet 20W Smart LED Batten",
    brand: "Wipro",
    category: "Furniture & Home Decor",
    price: 699,
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 8200,
    sentimentScore: 83,
    expertScore: 81,
    specs: {
      "Power Wattage": "20 Watts Smart LED Tubelight",
      "Connectivity": "Direct Wi-Fi connection (No smart hub)",
      "Color Spectrum": "16 Million Colors + Dynamic white hues",
      "Smart Control": "Amazon Alexa, Google Assistant"
    },
    pros: ["Allows setting perfect warm room ambiance with smartphone clicks", "Incredible affordable price tag for a high lumen smart tube", "Includes highly responsive music-synergy pulsing lights option"],
    cons: ["Requires dedicated 2.4 GHz WiFi router (does not connect over 5GHz)", "A tiny latency delay happens when router connection gets busy"],
    buyUrl: "https://wiproconsumerlighting.com/",
    reviews: [
      { user: "Tanya C.", rating: 5, text: "Perfect smart addition for our cozy balcony. App colors are spectacular.", date: "2026-04-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 699, rating: "4.4★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 749, rating: "4.2★", delivery: "Free delivery in 2 days", link: "https://www.flipkart.com" }
    ]
  },
  {
    id: 223,
    name: "Story@Home Blackout Window Curtains",
    brand: "Story@Home",
    category: "Furniture & Home Decor",
    price: 1199,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 5100,
    sentimentScore: 86,
    expertScore: 82,
    specs: {
      "Length Size": "Set of 2 curtains (5 Feet Window Size)",
      "Fabric Material": "Triple-weave dense polyester backing",
      "Ring Grommets": "8 Rustproof silver metal loops per panel",
      "Sun Blocker": "Blocks up to 95% of incoming ambient light"
    },
    pros: ["Blocks intense hot sun rays to keep flat cool", "Significantly dampens outdoor traffic honks and street noise", "Tear-resistant heavy premium canvas style drapery layout"],
    cons: ["Needs low heating iron swipes to clear packing creases", "Very heavy dense cloth needs robust metallic support rods"],
    buyUrl: "https://www.storyathome.com/",
    reviews: [
      { user: "Pankaj K.", rating: 5, text: "Saved our nursery from the extreme Delhi afternoons. Absolute pitch black room.", date: "2026-06-03", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 1199, rating: "4.5★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Myntra", price: 1299, rating: "4.3★", delivery: "Standard delivery", link: "https://www.myntra.com" }
    ]
  },

  // CATEGORY 16: Health & Wellness
  {
    id: 43,
    name: "Kent Grand Plus Purifier",
    brand: "Kent",
    category: "Health & Wellness",
    price: 16499,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 16200,
    sentimentScore: 89,
    expertScore: 90,
    specs: {
      "Technology": "RO + UV + UF + TDS Controller",
      "Storage": "9 Liters water tank",
      "Purification rate": "Up to 20 Liters per hour",
      "Target TDS limit": "Up to 2000 ppm input water"
    },
    pros: ["Maintains perfect natural taste and essential minerals", "Zero water wastage technology is fully sustainable", "Excellent widespread service network in India"],
    cons: ["Regular UV filter cartridge needs annual change", "Requires active wall electrical outlet plug"],
    buyUrl: "https://www.kent.co.in/",
    reviews: [
      { user: "Rohan K.", rating: 5, text: "Excellent water quality taste. Highly trust Kent for clean drinking water.", date: "2026-06-03", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 16499, rating: "4.7★", delivery: "Free delivery & expert install in 2 days", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 16799, rating: "4.5★", delivery: "Standard shipping in 3 days", link: "https://www.flipkart.com" },
      { store: "Croma", price: 16999, rating: "4.6★", delivery: "Free home installation", link: "https://www.croma.com" }
    ]
  },
  {
    id: 431,
    name: "Omron HEM 7120 Blood Pressure Monitor",
    brand: "Omron",
    category: "Health & Wellness",
    price: 1899,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 45000,
    sentimentScore: 93,
    expertScore: 91,
    specs: {
      "Type": "Automatic Upper Arm BP Monitor",
      "Inflation Tech": "Intellisense automatic compression",
      "Accuracy Spec": "Pressure: +/-3 mmHg; Pulse: +/-5% reading",
      "Cuff Size Fitting": "Comfortable 22 to 32cm arm circumference"
    },
    pros: ["Extremely simple one-touch operations ideal for older parents", "Most widely trusted professional BP brand in clinical households", "Includes smart notification trigger if body motion is detected"],
    cons: ["Does not archive history files for multiple users separately", "Requires 4 AA active batteries which drain if stored inside"],
    buyUrl: "https://www.omronbrandshop.com/",
    reviews: [
      { user: "Hiten P.", rating: 5, text: "A must have device. Extremely consistent readouts compared to hospital gauges.", date: "2026-05-12", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 1899, rating: "4.7★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Tata 1mg", price: 1949, rating: "4.6★", delivery: "Express health bundle delivery", link: "https://www.1mg.com" }
    ]
  },
  {
    id: 432,
    name: "Dr Trust Professional Digital Scale",
    brand: "Dr Trust",
    category: "Health & Wellness",
    price: 999,
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 18200,
    sentimentScore: 88,
    expertScore: 84,
    specs: {
      "Accuracy Division": "Highly precise 50g increments",
      "Platform glass": "6mm ultra-durable thermal tempered glass",
      "Display backlight": "Pristine blue backlit numeric LCD screen",
      "Extra feature": "Instant room temperature reader sensor"
    },
    pros: ["Outstanding consistency over successive steps without deviation", "Adds elegant modern look to bathrooms with slim grey styles", "Automatic sensor boots on contact and shuts down to save batteries"],
    cons: ["Must place on flat solid cement tiles (carpets distort reading)", "Glass can get slightly slippery when feet are wet"],
    buyUrl: "https://drtrust.in/",
    reviews: [
      { user: "Anish G.", rating: 5, text: "Excellent, highly accurate scale. Checked with dumbbell weight and it matches perfectly.", date: "2026-04-30", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 999, rating: "4.5★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 1049, rating: "4.3★", delivery: "Delivery in 2 days", link: "https://www.flipkart.com" }
    ]
  },
  {
    id: 433,
    name: "Himalaya Wellness Pure Herbs Ashvagandha",
    brand: "Himalaya",
    category: "Health & Wellness",
    price: 160,
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 32000,
    sentimentScore: 90,
    expertScore: 86,
    specs: {
      "Dosage Count": "60 highly concentrated extract tablets",
      "Main Botanical": "Pure Ashvagandha (Withania somnifera) 250mg",
      "Type Policy": "100% Organic Vegetarian Natural Formula",
      "Focus Benefits": "Lowers anxiety stress & improves stamina"
    },
    pros: ["Extremely affordable organic wellness stapled in Indian families", "Significantly calms mental focus and repairs sleep schedules", "No artificial synthetic additives or paraben compounds included"],
    cons: ["Needs regular dosage for 3 weeks to realize initial sleep gains", "Requires seeking doctor advice if taking underlying blood thinners"],
    buyUrl: "https://himalayawellness.in/",
    reviews: [
      { user: "Deviprasad", rating: 5, text: "Excellent natural supplement. Reduced my evening study stress fatigue fully.", date: "2026-05-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Himalaya Store", price: 160, rating: "4.7★", delivery: "Standard delivery under 3 days", link: "https://himalayawellness.in/" },
      { store: "Tata 1mg Store", price: 155, rating: "4.6★", delivery: "Express pharmacy delivery", link: "https://www.1mg.com" }
    ]
  },

  // CATEGORY 17: Pet Products
  {
    id: 24,
    name: "HUFT Orthopaedic Dog Bed",
    brand: "HUFT",
    category: "Pet Products",
    price: 5499,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 1200,
    sentimentScore: 93,
    expertScore: 88,
    specs: {
      "Material": "Premium orthopaedic foam with velvet",
      "Cover": "Removable washable zipped case",
      "Bed Dimensions": "90cm x 70cm x 10cm",
      "Weight Capacity": "Up to 35kg Large size"
    },
    pros: ["Extremely comfy posture relief for elderly or heavy puppies", "Machine washable high quality cover fabric", "No sagging after months of continuous sleep"],
    cons: ["Slightly expensive for a dog bed"],
    buyUrl: "https://headsupfortails.com/",
    reviews: [
      { user: "Radhika M.", rating: 5, text: "My golden retriever sleeps like a king! No joint clicks since switching.", date: "2026-06-02", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Heads Up For Tails", price: 5499, rating: "4.8★", delivery: "Free home shipping", link: "https://headsupfortails.com/" },
      { store: "Amazon.in", price: 5699, rating: "4.5★", delivery: "Free delivery under 2 days", link: "https://www.amazon.in" }
    ]
  },
  {
    id: 241,
    name: "Drools Focus Adult Super Premium Dog Food",
    brand: "Drools",
    category: "Pet Products",
    price: 2199,
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    reviewCount: 8400,
    sentimentScore: 87,
    expertScore: 83,
    specs: {
      "Pack Weight": "4 kg hermetic seal bag",
      "Core Ingredient": "Real Chicken meat (Zero corn, soy or wheat)",
      "Target Breed": "All adult dog breeds above 12 months",
      "Active Enhancers": "Omega 3 & 6 Fatty Acids for radiant coat"
    },
    pros: ["High quality single source protein maintains lean healthy muscles", "Remarkably minimizes seasonal dander flaking and fur shedding", "Highly digestible ingredients optimize stomach health"],
    cons: ["Higher cost markup compared to general filler kibbles", "Exudes heavy strong aroma when freshly poured"],
    buyUrl: "https://www.drools.com/",
    reviews: [
      { user: "Karthik R.", rating: 5, text: "My labrador has a shiny coat now and loves the chicken chunks. Stool quality is excellent.", date: "2026-05-14", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 2199, rating: "4.6★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 2249, rating: "4.3★", delivery: "Free delivery in 2 days", link: "https://www.flipkart.com" }
    ]
  },
  {
    id: 242,
    name: "Litter Champ Odorless Cat Box",
    brand: "Litter Champ",
    category: "Pet Products",
    price: 1499,
    image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 1600,
    sentimentScore: 84,
    expertScore: 81,
    specs: {
      "Box Material": "Anti-adhesion premium polymer plastic",
      "Included items": "Ergonomic hanging waste sieve scoop",
      "Box Dimensions": "48cm x 38cm x 15cm high walls",
      "Shield layout": "Tall splash guard borders"
    },
    pros: ["Tall splash walls prevent kittens from kicking dry clay onto floors", "Double-sealed polymer plastic keeps stubborn odors from locking", "Very solid convenient carry handle for easy washing"],
    cons: ["Hard clump clay sand must be purchased separately", "Can feel slightly small for massive cats beyond 8kg"],
    buyUrl: "https://www.headsupfortails.com",
    reviews: [
      { user: "Shruti S.", rating: 4, text: "The tall walls are a life-saver! No more litter particles scattered in my hallway.", date: "2026-04-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 1499, rating: "4.4★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Heads Up For Tails", price: 1549, rating: "4.2★", delivery: "Standard pet express delivery", link: "https://headsupfortails.com/" }
    ]
  },
  {
    id: 243,
    name: "Wahl Odor Control Pet Shampoo 500ml",
    brand: "Wahl",
    category: "Pet Products",
    price: 449,
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    reviewCount: 3900,
    sentimentScore: 89,
    expertScore: 83,
    specs: {
      "Liquid Volume": "500ml squeeze bottle",
      "Active Oils": "Eucalyptus and Spearmint natural extracts",
      "pH Safety": "Balanced, optimized for delicate dog dermis",
      "Concentrate type": "Thick heavy lather formula"
    },
    pros: ["Eliminates severe damp smell from dogs, converting into mint scent", "Paraben-free and PEG-80 free formula means zero tear burns", "Lathers exceptionally well; small dollop cleans double coats"],
    cons: ["Very strong spearmint aroma can trigger dog sneezing mid-bath", "Concentrated fluid must be hand-diluted with warm water"],
    buyUrl: "https://www.wahlin.com/",
    reviews: [
      { user: "Rajesh S.", rating: 5, text: "Amazing spearmint fresh smell that lasts up to 5 days after our vet wash. Very mild.", date: "2026-05-30", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 449, rating: "4.6★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Nykaa Man", price: 475, rating: "4.4★", delivery: "Standard delivery", link: "https://www.nykaa.com" }
    ]
  },

  // CATEGORY 18: Tools & Hardware
  {
    id: 25,
    name: "Bosch GSB 500 RE Impact Drill",
    brand: "Bosch",
    category: "Tools & Hardware",
    price: 4499,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    reviewCount: 13500,
    sentimentScore: 92,
    expertScore: 90,
    specs: {
      "Motor": "500 Watts compact motor",
      "Clutch": "Impact / drill modes",
      "Chuck Style": "10mm key locking metal chuck",
      "RPM range": "Up to 2600 Variable speed"
    },
    pros: ["Perfect for home maintenance projects across Indian bricks", "Widespread availability of matching spare bit packs", "Extremely portable and compact toolbox included"],
    cons: ["Includes wired cord only, no battery flexibility", "Chuck key is required to slide bits out"],
    buyUrl: "https://www.bosch.com/",
    reviews: [
      { user: "Arvind Swamy", rating: 5, text: "Excellent drill for hanging photos and doing home fixes. Powerful motor.", date: "2026-05-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 4499, rating: "4.7★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 4699, rating: "4.4★", delivery: "Standard shipping in 3 days", link: "https://www.flipkart.com" }
    ]
  },
  {
    id: 251,
    name: "iBELL Professional Tool Kit iB-501",
    brand: "iBELL",
    category: "Tools & Hardware",
    price: 1899,
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    reviewCount: 6500,
    sentimentScore: 83,
    expertScore: 80,
    specs: {
      "Tool Assortment": "115 multi-utility household hand tools",
      "Box Casing": "Impact resistant double molded hard-case",
      "Materials": "Carbon-steel alloy with comfortable rubberized sleeves",
      "Major Tools": "Hammer, screwdriver bits, level, pliers, wrench"
    },
    pros: ["Super professional selection covers all loose kitchen cabinet hinges", "Extremely cheap cost makes it standard inside Indian rental flats", "Soft non-slip grip handles provide superb leverage comfort"],
    cons: ["Susceptible to minor surface rust if stored in wet humid sinks", "Included wire cutters are not built for deep high-gauge hard metals"],
    buyUrl: "https://ibellstore.com/",
    reviews: [
      { user: "Vivek S.", rating: 5, text: "Wonderful set! Saving countless money from calling plumbers for small washer fixes.", date: "2026-04-12", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 1899, rating: "4.4★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Croma Store", price: 1999, rating: "4.1★", delivery: "Free box assembly tomorrow", link: "https://www.croma.com" }
    ]
  },
  {
    id: 252,
    name: "Bosch Go 3 Smart Screwdriver",
    brand: "Bosch",
    category: "Tools & Hardware",
    price: 3799,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 3800,
    sentimentScore: 92,
    expertScore: 89,
    specs: {
      "Input Torque": "5 Mechanical adjustable settings preset",
      "DC battery": "3.6 Volts Li-ion USB-C Rechargeable",
      "Braking Spec": "Electronic quick brake stops instantly",
      "Operation style": "Dual: Push-and-screw or button startup"
    },
    pros: ["Removes all wrist torque fatigue when assembling home target shelves", "USB-C compatibility plugs safely to any mobile phone wall block", "Mechanical clutch ring prevents stripping screw thread heads"],
    cons: ["Not meant or safe for wall brick concrete drilling purposes", "Bits are magnetized but tiny, easily misplaced in dust bins"],
    buyUrl: "https://www.bosch-pt.co.in/",
    reviews: [
      { user: "Devadathan", rating: 5, text: "Excellent tool for gadget builders! Fast USB-C recharge and solid metal gearing.", date: "2026-05-18", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Bosch Go India", price: 3799, rating: "4.8★", delivery: "Standard delivery", link: "https://www.bosch-pt.co.in/" },
      { store: "Amazon.in", price: 3900, rating: "4.7★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" }
    ]
  },
  {
    id: 253,
    name: "Stanley Retractable Utility Knife",
    brand: "Stanley",
    category: "Tools & Hardware",
    price: 299,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    reviewCount: 42000,
    sentimentScore: 95,
    expertScore: 93,
    specs: {
      "Blade Type": "Heavy carbon steel breakaway grid blade",
      "Body material": "Premium zinc alloy sturdy casing frame",
      "Sliding range": "3 lock positions adjustable length",
      "Security feature": "Tactile thumb slider slip retraction"
    },
    pros: ["Slices through courier box parcel labels like paper water", "Lifetime durability with quick blade swap designs", "Fully secure locking prevent loose blade shifts during hard cuts"],
    cons: ["Surgical level sharpness is hazardous; keep locked from young toddlers", "Replacement blade sheets must be purchased in direct multi-packs"],
    buyUrl: "https://www.stanleytools.com/",
    reviews: [
      { user: "Bala J.", rating: 5, text: "Simple, robust, perfectly weighted hand knife. Cuts heavy carpet sheets easily.", date: "2026-06-03", sentiment: "Positive" }
    ],
    extraPrices: [
      { store: "Amazon.in", price: 299, rating: "4.9★", delivery: "Free delivery tomorrow", link: "https://www.amazon.in" },
      { store: "Flipkart", price: 320, rating: "4.6★", delivery: "Express packaging delivery", link: "https://www.flipkart.com" }
    ]
  }
];
