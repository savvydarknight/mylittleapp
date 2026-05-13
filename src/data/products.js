const makeSlug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
const px = (id,w=800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&fit=crop&auto=format`;

const IMGS = {
  phone:  ["1591337234132-9c64b0b0b33a","1610945265064-0e34e5519bbf","1598327105854-b8a8f1a9e4e6","1592750475338-74b7b21085ab","1512941937669-90a1b58e7e9c","1585060544812-6b45742d762f","1574944985070-8f3ebc6b79d2","1556656793-08538906a9f8","1565849904461-4b0809d8f2ab","1567581935884-3349723552ca"],
  laptop: ["1496181133206-80ce9b88a853","1541807084-1a98b8c0af34","1484788984921-03950022c38b","1517694712202-14dd9538aa97","1593642702821-c8da6771f0c6","1525547719571-a2d4ac8945e2","1484807271518-5b44d01d2e37","1496181133206-80ce9b88a853"],
  audio:  ["1505740420928-5e560c06d30e","1484704849700-f032a568e944","1608043152269-52fd6a19e5b8","1545127398-14699efadb17","1618366712010-f4ae9c647723","1570394031596-c3bd4e40d086","1484704849700-f032a568e944","1505740420928-5e560c06d30e"],
  tablet: ["1544244015-000-3a1b8680a3e","1519241053-a1a6c2bb9090","1561154464-02997022a9d7","1587614382346-cb4a5978f4f0","1544244015-000-3a1b8680a3e","1519241053-a1a6c2bb9090"],
  tv:     ["1593784842333-a8c8e5b6e8c0","1567690187448-a3af4994f0c0","1601236705-1f8aa2f6b7bd","1593784842333-a8c8e5b6e8c0","1567690187448-a3af4994f0c0"],
  camera: ["1502920822-d58e1d3ef6e9","1452780212132-adac0e79a4e4","1516035069371-29a1b244cc32","1606983340126-99ab4feaa64a","1502920822-d58e1d3ef6e9","1452780212132-adac0e79a4e4"],
  gaming: ["1538481199005-9709dbee9c0c","1606318801954-1e3d6e6e6e6e","1592561199818-3a8bdc4b6a6a","1593305841991-05c297ba4575","1538481199005-9709dbee9c0c","1606318801954-1e3d6e6e6e6e"],
  watch:  ["1523475496153-b6e9f4a42bc8","1546868871-7041f2a55e12","1523475496153-b6e9f4a42bc8","1546868871-7041f2a55e12"],
  smarthome:["1558618666-fcd25c85cd64","1567538851399-f6696b5c2e5e","1558089687-f282ffcbc126","1558618666-fcd25c85cd64"],
  accessor:["1574944985070-8f3ebc6b79d2","1572635526324-e8b8d29d490e","1589492477418-cf57a7f9bd12","1527864551002-5d3c347b01a1","1574944985070-8f3ebc6b79d2"],
  keyboard:["1587829741301-dc798b83add3","1593640408182-31c228b12a89","1541140134-7d89e0ef5f82","1587829741301-dc798b83add3"],
  router:  ["1558618666-fcd25c85cd64","1544244015-000-3a1b8680a3e","1558618666-fcd25c85cd64"],
  power:   ["1609091839311-d5365f9ff1c5","1571171519067-849d6bfc33b9","1609091839311-d5365f9ff1c5"],
  monitor: ["1527443224154-c4a3942d3acf","1593642702821-c8da6771f0c6","1527443224154-c4a3942d3acf"],
};

const imgs = (cat, n=4) => {
  const pool = IMGS[cat] || IMGS.phone;
  return Array.from({length:n}, (_,i) => px(pool[i % pool.length]));
};

const r = (lo,hi) => Math.round((lo + Math.random()*(hi-lo))*100)/100;
const ri = (lo,hi) => Math.floor(lo + Math.random()*(hi-lo+1));

// ── SMARTPHONES ──────────────────────────────────────────────────────────────
const phoneBrands = [
  {b:"Apple",    models:["iPhone 16 Pro Max 256GB Natural Titanium","iPhone 16 Pro 128GB Black Titanium","iPhone 16 Plus 256GB Ultramarine","iPhone 16 128GB Pink","iPhone 15 Pro Max 512GB Blue Titanium","iPhone 15 Pro 256GB White Titanium","iPhone 15 256GB Green","iPhone 14 Pro 256GB Deep Purple","iPhone 14 128GB Midnight","iPhone SE 3rd Gen 64GB Starlight"]},
  {b:"Samsung",  models:["Galaxy S25 Ultra 512GB Titanium Gray","Galaxy S25+ 256GB Icy Blue","Galaxy S25 128GB Navy","Galaxy Z Fold 6 512GB Black","Galaxy Z Flip 6 256GB Crafted Black","Galaxy A55 5G 256GB Awesome Iceblue","Galaxy A35 5G 128GB Awesome Lilac","Galaxy A25 5G 128GB Blue","Galaxy M55 5G 256GB Midnight Blue","Galaxy F55 5G 128GB Apricot Crush","Galaxy Xcover 7 128GB Black","Galaxy A15 5G 128GB Blue Black"]},
  {b:"Google",   models:["Pixel 9 Pro XL 256GB Obsidian","Pixel 9 Pro 128GB Hazel","Pixel 9 128GB Wintergreen","Pixel 8a 128GB Bay","Pixel 8 Pro 256GB Bay","Pixel 8 128GB Obsidian","Pixel 7a 128GB Snow"]},
  {b:"OnePlus",  models:["OnePlus 13 512GB Midnight Ocean","OnePlus 12R 256GB Cool Blue","OnePlus Nord 4 256GB Mercurial Silver","OnePlus Nord CE 4 Lite 128GB Super Silver","OnePlus Open 2 512GB Emerald Dusk","OnePlus 13R 256GB Nebula Noir"]},
  {b:"Xiaomi",   models:["Xiaomi 15 Ultra 512GB White","Xiaomi 15 Pro 256GB Black","Xiaomi 14T Pro 512GB Titan Gray","Xiaomi 14T 256GB Lemon Green","Redmi Note 14 Pro+ 256GB Midnight Black","Redmi Note 14 Pro 128GB Aurora Purple","Redmi 14C 128GB Starry Blue","Xiaomi 14 Ultra 512GB White"]},
  {b:"Infinix",  models:["Hot 50 Pro+ 256GB Racing Black","Hot 50i 128GB Starry Silver","Note 40 Pro 5G 256GB Vintage Green","Zero 40 5G 256GB Shinning Gold","Smart 9 64GB Crystal Green","Hot 50 Play 64GB Surfing Green"]},
  {b:"Tecno",    models:["Camon 30 Pro 5G 256GB Uyuni Salt White","Spark 30 Ultra 256GB Obsidian Black","Phantom V Fold 2 512GB Mystic Dawn","Pova 6 Pro 256GB Comet Green","Pop 9 128GB Glacier Blue","Camon 30 128GB Champagne Gold"]},
  {b:"Oppo",     models:["Find X8 Pro 512GB Space Black","Find X8 256GB Space Gray","Reno 13 Pro 256GB Sepia Brown","Reno 12 5G 256GB Matte Brown","Reno 12 Pro 512GB Black","A3 Pro 256GB Starry Night","A79 5G 128GB Mystery Black"]},
  {b:"Motorola", models:["Edge 50 Ultra 512GB Nordic Wood","Edge 50 Pro 256GB Black Beauty","Moto G85 5G 256GB Cobalt Blue","Moto G55 5G 128GB Smoky Green","Razr 50 Ultra 256GB Midnight Blue","Razr 50 512GB Koala Gray","Edge 50 Neo 256GB Grisaille"]},
  {b:"Realme",   models:["GT 7 Pro 512GB Mars Orange","GT 6 256GB Fluid Silver","Narzo 70 Pro 5G 256GB Glass Gold","12+ 5G 256GB Navigator Beige","C67 5G 128GB Starry Night","12 Pro+ 5G 256GB Pearl White","GT Neo 6 SE 256GB Cyclone Gray"]},
  {b:"Vivo",     models:["X200 Pro 512GB Titanium Gray","X200 256GB Cosmos Black","V40 Pro 256GB Lotus Pink","V40 256GB Ganges Blue","Y300 Pro 256GB Titanium Gold","T3 Ultra 256GB Artic Dawn"]},
  {b:"Honor",    models:["Magic7 Pro 512GB Black","Magic7 256GB Cyan Lake","Magic6 Pro 512GB Vegan Leather Black","X9b 256GB Emerald Green","200 Pro 512GB Midnight Black","200 256GB Peacock Blue"]},
  {b:"Nothing",  models:["Phone (3) 512GB Black","Phone (3a) 256GB White","Phone (2a) Plus 256GB Dark","Phone (2) 256GB Black","CMF Phone 2 Pro 256GB Dark Gray"]},
  {b:"Asus",     models:["ROG Phone 9 Pro 1TB Phantom Black","ROG Phone 9 512GB Ghost","Zenfone 11 Ultra 256GB Skyline Blue","Zenfone 10 256GB Eclipse Red"]},
];

const smartphones = [];
let pid = 1;
for (const {b, models} of phoneBrands) {
  for (const model of models) {
    const base = b==="Apple"?699:b==="Samsung"&&model.includes("Ultra")?999:b==="Google"?499:b==="Asus"&&model.includes("ROG")?999:149;
    const ceiling = b==="Apple"?1399:b==="Samsung"&&model.includes("Ultra")?1399:b==="Google"?1099:b==="Asus"?1399:799;
    const price = Math.round(r(base, ceiling));
    const op = Math.random()>0.38 ? Math.round(price*r(1.06,1.28)) : undefined;
    smartphones.push({
      id:`ph-${pid++}`, slug:makeSlug(`${b}-${model}`),
      title:`${b} ${model}`, brand:b, category:"smartphones", subcategory:b.toLowerCase().replace(/ /g,"-"),
      price, originalPrice:op,
      images: imgs("phone", 5),
      rating: Number(r(3.7,5.0).toFixed(1)), reviewCount: ri(150,40000), stock: ri(0,250),
      badge: price>900?"Premium":price>500?"":Math.random()>0.65?"Hot":"",
      warranty:"1 Year Apple/Manufacturer Warranty",
      specs:{ Display:price>800?"6.7\" LTPO AMOLED 2K+ 120Hz":price>450?"6.5\" AMOLED FHD+ 120Hz":"6.6\" IPS LCD 90Hz", Chip:b==="Apple"?"Apple A18/A17 Pro":price>600?"Snapdragon 8 Elite":"MediaTek Dimensity 700", Camera:price>800?"200MP+50MP+12MP Triple":price>450?"64MP+12MP Dual":"50MP Main", Battery:price>800?"5000mAh 80W Fast":"4500mAh 33W", RAM:price>800?"12GB":price>450?"8GB":"4GB", Storage:model.includes("512")?"512GB":model.includes("256")?"256GB":model.includes("128")?"128GB":"64GB", OS:b==="Apple"?"iOS 18":"Android 15", Network:"5G" },
      description:`The ${b} ${model} delivers exceptional performance with advanced camera capabilities, blazing-fast 5G connectivity, and all-day battery life. Crafted with premium materials for professionals and enthusiasts who demand the very best from their mobile experience. Features industry-leading AI capabilities and a stunning display.`,
      features:["5G Connectivity","Face/Fingerprint ID","Fast Wireless Charging","Water Resistant IP68","AI-powered Camera"],
      tags:[b.toLowerCase(),"smartphone","mobile",b==="Apple"?"ios":"android","5g"],
      inBox:[`${b} ${model}`, "USB-C Cable", "SIM Ejector Tool", "Quick Start Guide"],
    });
  }
}

// ── LAPTOPS ──────────────────────────────────────────────────────────────────
const laptopData = [
  {b:"Apple", models:["MacBook Pro 16\" M4 Max 1TB Space Black","MacBook Pro 14\" M4 Pro 512GB Silver","MacBook Air 15\" M3 16GB 512GB Midnight","MacBook Air 13\" M3 8GB 256GB Starlight","MacBook Pro 13\" M2 8GB 256GB Space Gray"]},
  {b:"Dell",  models:["XPS 15 9570 Core Ultra 9 32GB 1TB","XPS 13 Plus 9340 Core Ultra 7 16GB 512GB","Inspiron 16 Plus 7640 Core Ultra 7 16GB 512GB","Latitude 9450 Core Ultra 7 32GB 1TB","Alienware m18 R2 Core Ultra 9 64GB 2TB","Vostro 15 3530 Core i7 16GB 512GB","Precision 5690 Core Ultra 9 64GB 2TB","G16 Gaming Core Ultra 9 RTX 4080 32GB"]},
  {b:"HP",    models:["Spectre x360 14 Core Ultra 7 16GB 1TB","Envy 16 Core Ultra 9 32GB 1TB","EliteBook 840 G11 Core Ultra 7 16GB 512GB","Omen 16 Core Ultra 9 RTX 4070 32GB","Pavilion 15 Core i7 16GB 512GB","ProBook 450 G10 Core i5 16GB 512GB","Victus 16 Core Ultra 7 RTX 4070 16GB","HP Dev One Ryzen 9 16GB 1TB"]},
  {b:"Lenovo",models:["ThinkPad X1 Carbon Gen 12 Ultra 7 32GB 1TB","IdeaPad Pro 5 16\" OLED Ultra 7 32GB 1TB","Legion Pro 7i Gen 9 Ultra 9 RTX 4090 32GB","Yoga 9i 14\" OLED Ultra 7 32GB 1TB","ThinkBook 16 G6 Core Ultra 5 16GB 512GB","Legion Slim 5 Ryzen 7 RTX 4060 16GB 1TB","ThinkPad E14 Gen 6 Ultra 5 16GB 512GB"]},
  {b:"Asus",  models:["ROG Zephyrus G16 Ryzen AI 9 RTX 4090 32GB","ZenBook Pro 16X OLED Ultra 9 32GB 1TB","VivoBook Pro 16 OLED Ultra 7 16GB 512GB","TUF Gaming A15 Ryzen 9 RTX 4070 16GB","ExpertBook B9 OLED Ultra 7 32GB 1TB","ProArt Studiobook 16 Ultra 9 RTX 4090 64GB"]},
  {b:"Microsoft",models:["Surface Laptop 6 15\" Core Ultra 7 64GB 1TB","Surface Laptop 6 13.5\" Core Ultra 5 16GB 512GB","Surface Pro 11 Snapdragon X Elite 32GB 1TB","Surface Pro 11 Intel Ultra 5 16GB 512GB","Surface Laptop Studio 2 Core Ultra 9 64GB 2TB"]},
  {b:"Razer", models:["Blade 16 Core Ultra 9 RTX 4090 64GB 4TB","Blade 15 Core Ultra 9 RTX 4080 32GB 2TB","Blade 14 Ryzen 9 RTX 4070 16GB 1TB"]},
  {b:"Acer",  models:["Swift Go 14 OLED Ryzen 7 16GB 512GB","Predator Helios Neo 16 Core Ultra 9 RTX 4080","Aspire 5 Core i7 16GB 512GB","ConceptD 7 Pro Core Ultra 9 RTX 4090","Nitro 5 Ryzen 7 RTX 4060 16GB 1TB"]},
  {b:"Samsung",models:["Galaxy Book4 Ultra 16\" Core Ultra 9 RTX 4070","Galaxy Book4 Pro 360 14\" Core Ultra 7 16GB","Galaxy Book4 360 15\" Core Ultra 5 16GB","Galaxy Book4 Edge Snapdragon X Elite 16GB"]},
  {b:"LG",    models:["Gram 17 2-in-1 Core Ultra 7 32GB 1TB","Gram 16 OLED Core Ultra 7 32GB 1TB","Gram 14 Core Ultra 5 16GB 512GB","Gram Pro 16 Core Ultra 9 32GB 1TB"]},
  {b:"Huawei",models:["MateBook X Pro 2024 Core Ultra 7 32GB 1TB","MateBook 16s Core Ultra 9 32GB 1TB","MateBook D 16 Core i7 16GB 512GB"]},
  {b:"MSI",   models:["Creator Z17 Core Ultra 9 RTX 4090 64GB","Titan GT77 HX Core i9 RTX 4090 64GB","Prestige 16 AI Studio Core Ultra 9"]},
];

const laptops = [];
let lid = 1;
for (const {b, models} of laptopData) {
  for (const model of models) {
    const price = Math.round(b==="Apple"?r(999,3999):b==="Razer"?r(1999,4499):model.includes("RTX 4090")||model.includes("M4 Max")?r(2499,3999):model.includes("Pro")||model.includes("Ultra")?r(1299,2999):r(499,1499));
    const op = Math.random()>0.35 ? Math.round(price*r(1.05,1.32)) : undefined;
    laptops.push({
      id:`lt-${lid++}`, slug:makeSlug(`${b}-${model}`),
      title:`${b} ${model}`, brand:b, category:"laptops", subcategory:model.toLowerCase().includes("gaming")||model.toLowerCase().includes("rog")||model.toLowerCase().includes("omen")||model.toLowerCase().includes("predator")||model.toLowerCase().includes("legion")||model.toLowerCase().includes("alienware")?"gaming-laptops":"laptops",
      price, originalPrice:op,
      images: imgs("laptop", 5),
      rating: Number(r(3.9,5.0).toFixed(1)), reviewCount: ri(80,22000), stock: ri(0,80),
      badge: price>2500?"Pro Grade":price>1500?"":Math.random()>0.6?"Sale":"",
      warranty: b==="Apple"?"1 Year AppleCare":b==="Lenovo"?"3 Year Premier Support":"1 Year On-Site",
      specs:{
        CPU: b==="Apple"?"Apple M4/M4 Pro/M4 Max":model.includes("Ryzen")?"AMD Ryzen AI 9/7":"Intel Core Ultra 9/7",
        GPU: model.includes("4090")?"NVIDIA RTX 4090 16GB":model.includes("4080")?"NVIDIA RTX 4080 12GB":model.includes("4070")?"NVIDIA RTX 4070 8GB":model.includes("4060")?"NVIDIA RTX 4060 8GB":b==="Apple"?"Apple GPU 40-core":"Intel Arc / Integrated",
        RAM: model.includes("64GB")?"64GB DDR5":model.includes("32GB")?"32GB DDR5":model.includes("16GB")?"16GB LPDDR5":"8GB LPDDR5",
        Storage: model.includes("4TB")?"4TB NVMe SSD":model.includes("2TB")?"2TB NVMe SSD":model.includes("1TB")?"1TB NVMe SSD":"512GB NVMe SSD",
        Display: price>2000?"16\" OLED 3.2K 120Hz":price>1200?"15.6\" FHD IPS 144Hz":"14\" FHD IPS 60Hz",
        Battery: b==="Apple"?"22hr":price>1500?"8hr (fast charge)":"6hr",
        Weight: b==="Apple"?"2.14kg":model.includes("Blade")||model.includes("ZenBook")?"1.8kg":"2.2kg",
        OS: b==="Apple"?"macOS Sequoia":"Windows 11 Pro",
      },
      description:`The ${b} ${model} combines cutting-edge performance with premium build quality. Designed for professionals, creators, and power users. Built for demanding workloads, creative applications, and everything in between. Industry-leading thermals, incredible display quality, and a keyboard experience that sets the standard.`,
      features:["Thunderbolt 4/USB4","Wi-Fi 6E / 7","Fingerprint Reader","Backlit Keyboard","Military-grade durability"],
      tags:[b.toLowerCase(),"laptop","computer","notebook",model.toLowerCase().includes("gaming")?"gaming":"productivity"],
      inBox:[`${b} ${model}`,`${price>1000?"140W":"65W"} USB-C Power Adapter`,"USB-C Cable","Documentation"],
    });
  }
}

// ── AUDIO ─────────────────────────────────────────────────────────────────────
const audioBrands = [
  {b:"Sony",    models:["WH-1000XM6 Wireless Headphones Black","WH-1000XM5 Wireless Headphones Midnight Blue","WF-1000XM5 True Wireless Earbuds Black","LinkBuds S True Wireless Black","WH-CH720N Lightweight Wireless Blue","Inzone H9 Wireless Gaming Headset White","WF-C700N True Wireless Black","SRS-XG500 Portable Speaker Black"]},
  {b:"Apple",   models:["AirPods Pro 2nd Gen USB-C White","AirPods 4 Active Noise Cancellation White","AirPods Max USB-C Midnight","AirPods Max USB-C Starlight","HomePod 2nd Gen Midnight","HomePod mini Orange"]},
  {b:"Bose",    models:["QuietComfort Ultra Headphones Sandstone","QuietComfort Ultra Earbuds Moonstone Blue","QuietComfort 45 Wireless White Smoke","SoundLink Max Portable Speaker Blue Denim","Bose Smart Speaker 500 Luxe Silver","QuietComfort Earbuds II Triple Black"]},
  {b:"Samsung", models:["Galaxy Buds3 Pro White","Galaxy Buds3 Silver","Galaxy Buds FE Graphite","Soundbar Q990D 11.1.4ch","Soundbar Q800D 5.1.2ch","HW-S800D Ultra Slim Soundbar"]},
  {b:"JBL",     models:["Charge 6 Black","Flip 7 Blue","Xtreme 4 Squad","Tour Pro 3 True Wireless","Pulse 6 Portable Speaker","Reflect Aero TWS Black","Boombox 3 Portable Speaker","Tune Beam True Wireless Black"]},
  {b:"Sennheiser",models:["Momentum 4 Wireless Denim","Momentum True Wireless 4 Black","Accentum Wireless Black","HD 560S Open Back Headphones","AMBEO Soundbar Plus","IE 600 In-Ear Headphones"]},
  {b:"Bang & Olufsen",models:["Beoplay H100 Black Anthracite","Beoplay EX True Wireless Black Anthracite","Beoplay HX Timber","Beosound A5 Natural Aluminum","Beosound Theatre Soundbar"]},
  {b:"Marshall", models:["Emberton III Portable Speaker Black","Stanmore III Bluetooth Speaker Black","Acton III Bluetooth Speaker Black","Middleton Portable Speaker Black","Monitor III ANC Wireless Headphones"]},
  {b:"Anker",   models:["Soundcore Liberty 4 NC True Wireless Black","Soundcore Q45 Wireless Headphones White","Soundcore Motion X600 Portable Speaker Blue","Soundcore Life Q30 Wireless Black","Soundcore Space A40 True Wireless Navy"]},
  {b:"Jabra",   models:["Evolve2 85 UC Wireless Black","Elite 10 Gen 2 Gloss Black","Elite 4 True Wireless Dark Grey","Speak2 75 UC Bluetooth Speakerphone","PanaCast 50 Video Conferencing System"]},
  {b:"Sonos",   models:["Era 300 Spatial Audio Speaker White","Era 100 Smart Speaker Black","Move 2 Portable Speaker Olive","Beam Gen 2 Soundbar Black","Arc Ultra Premium Soundbar Black"]},
];

const audioProds = [];
let auid = 1;
for (const {b, models} of audioBrands) {
  for (const model of models) {
    const price = Math.round(b==="Bang & Olufsen"?r(299,999):b==="Apple"&&model.includes("Max")?r(449,549):b==="Sonos"&&model.includes("Arc")?r(699,899):b==="Apple"?r(129,249):b==="Bose"?r(149,399):b==="Sennheiser"&&model.includes("IE 600")?r(599,699):r(29,349));
    const op = Math.random()>0.38 ? Math.round(price*r(1.05,1.22)) : undefined;
    const isBuds = model.toLowerCase().includes("bud")||model.toLowerCase().includes("pod")||model.toLowerCase().includes("wireless")&&!model.toLowerCase().includes("speaker")&&!model.toLowerCase().includes("soundbar");
    const isSpeaker = model.toLowerCase().includes("speaker")||model.toLowerCase().includes("soundbar")||model.toLowerCase().includes("homepod");
    audioProds.push({
      id:`au-${auid++}`, slug:makeSlug(`${b}-${model}`),
      title:`${b} ${model}`, brand:b, category:"audio",
      subcategory: isSpeaker?"speakers":isBuds?"earbuds":"headphones",
      price, originalPrice:op,
      images: imgs("audio", 5),
      rating: Number(r(4.0,5.0).toFixed(1)), reviewCount: ri(300,48000), stock: ri(0,200),
      badge: price>400?"Premium":Math.random()>0.7?"Top Rated":"",
      warranty: b==="Bang & Olufsen"?"2 Year":"1 Year",
      specs:{
        Type: isSpeaker?"Wireless Speaker":isBuds?"True Wireless Earbuds":"Over-ear Wireless Headphones",
        ANC: price>120&&!isSpeaker?"Active Noise Cancellation":"—",
        Battery: isSpeaker?`${ri(12,32)}hr`:`${ri(6,9)}hr + ${ri(18,32)}hr case`,
        Bluetooth:"5.3 Multipoint",
        Water_Resistance: price>100?"IPX4":"—",
        Driver: isBuds?"6–12mm custom":isSpeaker?"Multi-driver array":"40mm custom",
        Frequency:"20Hz–20kHz",
      },
      description:`The ${b} ${model} delivers exceptional audio quality with premium acoustic engineering and advanced noise isolation. Designed for audiophiles and casual listeners alike — experience music the way artists intended.`,
      features:["Multipoint Connection","Voice Assistant","Transparency Mode","Auto Pause/Play","Customizable EQ"],
      tags:[b.toLowerCase(),"audio","music","wireless",isBuds?"earbuds":"headphones"],
      inBox:[`${b} ${model}`,isBuds?"Charging Case":"","3x Ear Tips","USB-C Cable","Quick Start Guide"].filter(Boolean),
    });
  }
}

// ── TABLETS ───────────────────────────────────────────────────────────────────
const tabletData = [
  {b:"Apple",t:"iPad Pro 13\" M4 2TB Wi-Fi + Cellular Space Black",p:2199},
  {b:"Apple",t:"iPad Pro 13\" M4 256GB Wi-Fi Silver",p:1299},
  {b:"Apple",t:"iPad Pro 11\" M4 512GB Wi-Fi + Cellular Space Black",p:1199},
  {b:"Apple",t:"iPad Pro 11\" M4 256GB Wi-Fi Silver",p:999},
  {b:"Apple",t:"iPad Air 13\" M2 256GB Wi-Fi Blue",p:799},
  {b:"Apple",t:"iPad Air 11\" M2 128GB Wi-Fi Purple",p:599},
  {b:"Apple",t:"iPad 10th Gen 256GB Wi-Fi Yellow",p:449},
  {b:"Apple",t:"iPad mini 7 512GB Wi-Fi Starlight",p:699},
  {b:"Samsung",t:"Galaxy Tab S10 Ultra 1TB 5G Graphite",p:1399},
  {b:"Samsung",t:"Galaxy Tab S10+ 512GB Wi-Fi Silver",p:1099},
  {b:"Samsung",t:"Galaxy Tab S10 256GB Wi-Fi Graphite",p:799},
  {b:"Samsung",t:"Galaxy Tab S10 FE 256GB 5G Mint",p:599},
  {b:"Samsung",t:"Galaxy Tab S9 FE+ 256GB 5G Lavender",p:499},
  {b:"Samsung",t:"Galaxy Tab A9+ 64GB Wi-Fi Graphite",p:279},
  {b:"Microsoft",t:"Surface Pro 11 Snapdragon X Elite 64GB 1TB",p:1999},
  {b:"Microsoft",t:"Surface Pro 11 Intel Ultra 7 32GB 512GB",p:1599},
  {b:"Microsoft",t:"Surface Pro 11 Intel Ultra 5 16GB 256GB",p:1199},
  {b:"Microsoft",t:"Surface Go 4 Intel N200 8GB 256GB",p:699},
  {b:"Lenovo",t:"Tab P12 Pro 12.6\" 12GB 256GB AMOLED",p:699},
  {b:"Lenovo",t:"Tab Extreme 12.7\" 12GB 256GB",p:599},
  {b:"Lenovo",t:"Tab P11 Pro Gen 2 8GB 256GB",p:449},
  {b:"Xiaomi",t:"Pad 7 Pro 12GB 512GB Pearl White",p:699},
  {b:"Xiaomi",t:"Pad 7 8GB 256GB Champagne Gold",p:499},
  {b:"Huawei",t:"MatePad Pro 13.2\" OLED 12GB 256GB",p:849},
  {b:"OnePlus",t:"Pad 2 12GB 256GB Nimbus Gray",p:549},
  {b:"Amazon",t:"Fire HD 10 Plus 64GB 2024",p:199},
  {b:"Amazon",t:"Fire HD 8 Plus 32GB 2024",p:109},
  {b:"Realme",t:"Pad X2 Pro 12GB 256GB 5G",p:399},
  {b:"Asus",t:"ROG Flow Z13 16GB 512GB Gaming Tablet",p:1499},
  {b:"TCL",t:"NXTPAPER 14 Gen 2 8GB 256GB",p:299},
].map((p,i)=>({
  id:`tb-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b, category:"tablets", subcategory:p.b.toLowerCase(),
  price:p.p, originalPrice:Math.random()>0.4?Math.round(p.p*r(1.06,1.22)):undefined,
  images:imgs("tablet",5),
  rating:Number(r(4.0,5.0).toFixed(1)), reviewCount:ri(100,18000), stock:ri(0,100),
  badge:p.p>1000?"Premium":p.p<150?"Budget Pick":"",
  warranty:"1 Year",
  specs:{Display:p.b==="Apple"?"Ultra Retina XDR OLED":p.p>700?"AMOLED 120Hz":"IPS LCD 90Hz",Chip:p.b==="Apple"?"Apple M4/M2":p.b==="Microsoft"&&p.t.includes("Snapdragon")?"Snapdragon X Elite":"Snapdragon/MediaTek",Battery:p.p>600?"10,000mAh":"7,040mAh",Storage:p.t.includes("1TB")?"1TB":p.t.includes("512")?"512GB":p.t.includes("256")?"256GB":"128GB",OS:p.b==="Apple"?"iPadOS 18":p.b==="Microsoft"?"Windows 11":"Android 15 / One UI Tab 7"},
  description:`${p.b} ${p.t} – A powerhouse tablet for work, creativity and entertainment. Premium build quality with all-day battery life and a stunning display engineered for productivity and content creation.`,
  features:["Cellular Option Available","Stylus Support","USB-C / Thunderbolt","Face/Fingerprint Unlock","Keyboard Accessory Support"],
  tags:[p.b.toLowerCase(),"tablet","ipad","android"],
  inBox:[`${p.b} ${p.t}`,"USB-C Cable","Quick Start Guide"],
}));

// ── TVs & MONITORS ────────────────────────────────────────────────────────────
const tvData = [
  {b:"Samsung",t:'98" QN900D Neo QLED 8K Smart TV 2024',p:9999},
  {b:"Samsung",t:'85" QN990D Neo QLED 8K Smart TV 2024',p:5999},
  {b:"Samsung",t:'75" QN90D Neo QLED 4K Smart TV 2024',p:2499},
  {b:"Samsung",t:'65" QN90D Neo QLED 4K Smart TV 2024',p:1799},
  {b:"Samsung",t:'55" QN85D Neo QLED 4K Smart TV 2024',p:1199},
  {b:"LG",t:'97" G4 OLED evo Gallery Series 4K',p:6999},
  {b:"LG",t:'83" G4 OLED evo Gallery Series 4K',p:4299},
  {b:"LG",t:'77" C4 OLED evo 4K Smart TV 2024',p:2799},
  {b:"LG",t:'65" C4 OLED evo 4K Smart TV 2024',p:1799},
  {b:"LG",t:'55" B4 OLED 4K Smart TV 2024',p:1199},
  {b:"Sony",t:'85" XR A95L QD-OLED 4K Bravia XR',p:5499},
  {b:"Sony",t:'77" XR A95L QD-OLED 4K Bravia XR',p:3499},
  {b:"Sony",t:'65" XR A80L OLED 4K Bravia XR',p:2499},
  {b:"Sony",t:'75" XR X95L Mini LED 4K Bravia XR',p:2799},
  {b:"Hisense",t:'100" L9H Laser TV TriChroma UST',p:6999},
  {b:"Hisense",t:'85" U8N Mini-LED ULED 4K 2024',p:1499},
  {b:"Hisense",t:'75" U8K Mini-LED ULED 4K 2024',p:1299},
  {b:"Hisense",t:'65" U7K ULED 4K Smart TV 2024',p:899},
  {b:"TCL",t:'98" QM891G Mini LED QLED 4K Google TV',p:3499},
  {b:"TCL",t:'75" C855 4K Mini LED QLED Google TV',p:1099},
  {b:"Philips",t:'77" OLED+908 4K Ambilight 2024',p:3499},
  {b:"Dell",t:'34" AW3423DWF QD-OLED 165Hz Gaming Monitor',p:799},
  {b:"Dell",t:'32" S3222DGM Curved VA 165Hz Gaming',p:399},
  {b:"Samsung",t:'32" Odyssey G8 OLED 240Hz Gaming Monitor',p:799},
  {b:"LG",t:'27" 27GP850-B IPS Nano 165Hz Gaming',p:299},
  {b:"Asus",t:'27" ROG Swift PG279QM QHD 240Hz IPS',p:599},
  {b:"Alienware",t:'34" AW3423DW QD-OLED Curved 175Hz',p:999},
  {b:"BenQ",t:'32" PD3225U 4K IPS Designer Monitor',p:899},
  {b:"LG",t:'45" UltraWide 45GR95QE OLED 240Hz',p:1299},
  {b:"MSI",t:'27" MAG 274QRFDE QD-OLED 180Hz',p:599},
].map((p,i)=>({
  id:`tv-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b,
  category:p.t.toLowerCase().includes("monitor")?"monitors":"tvs",
  subcategory:p.t.toLowerCase().includes("oled")?"oled":p.t.toLowerCase().includes("qled")||p.t.toLowerCase().includes("qd-oled")?"qled":"led",
  price:p.p, originalPrice:Math.random()>0.4?Math.round(p.p*r(1.05,1.28)):undefined,
  images:imgs("tv",5),
  rating:Number(r(4.2,5.0).toFixed(1)), reviewCount:ri(150,18000), stock:ri(2,50),
  badge:p.p>3000?"Flagship":p.p>1500?"":Math.random()>0.6?"Great Deal":"",
  warranty:"2 Year Parts & Labor",
  specs:{Panel:p.t.includes("QD-OLED")?"QD-OLED":p.t.includes("OLED")?"WOLED":p.t.includes("Mini")?"Mini LED":"QLED",Resolution:p.t.includes("8K")?"8K (7680x4320)":"4K UHD (3840x2160)",Refresh_Rate:p.t.includes("240Hz")?"240Hz":p.t.includes("165Hz")?"165Hz":p.t.includes("180Hz")?"180Hz":"144Hz",HDR:"HDR10+ / Dolby Vision / HLG",Smart_OS:p.b==="LG"?"webOS 24":p.b==="Samsung"?"Tizen OS":"Google TV"},
  description:`The ${p.b} ${p.t} delivers a breathtaking visual experience with industry-leading picture technology, intelligent processing, and smart connectivity. Every scene is rendered with breathtaking accuracy, depth, and luminance.`,
  features:["4K/8K Upscaling AI","Gaming Mode 4K@120Hz","Dolby Atmos Sound","AirPlay / Chromecast","Multiple HDMI 2.1 Ports"],
  tags:[p.b.toLowerCase(),"tv","television","4k","smart-tv"],
  inBox:[`${p.b} ${p.t}`,"Remote Control","Power Cable","Quick Setup Guide"],
}));

// ── CAMERAS ───────────────────────────────────────────────────────────────────
const cameraData = [
  {b:"Sony",t:"Alpha A7R V 61MP Full-Frame Mirrorless",p:3499},
  {b:"Sony",t:"Alpha A7 IV 33MP Full-Frame Mirrorless",p:2499},
  {b:"Sony",t:"Alpha A7C II 33MP Compact Full-Frame",p:2299},
  {b:"Sony",t:"ZV-E10 II APS-C Mirrorless Vlogging",p:699},
  {b:"Canon",t:"EOS R5 Mark II 45MP Full-Frame",p:3999},
  {b:"Canon",t:"EOS R6 Mark II 24.2MP Full-Frame",p:2499},
  {b:"Canon",t:"EOS R8 24.2MP Full-Frame Entry",p:1399},
  {b:"Canon",t:"EOS R50 24.2MP APS-C Creator Kit",p:699},
  {b:"Nikon",t:"Z8 45.7MP Full-Frame Mirrorless",p:3999},
  {b:"Nikon",t:"Z6 III 24.5MP Full-Frame Mirrorless",p:1999},
  {b:"Nikon",t:"Z30 20.9MP APS-C Vlogger Kit",p:699},
  {b:"Fujifilm",t:"X-T5 40MP APS-C Retro Mirrorless",p:1699},
  {b:"Fujifilm",t:"X100VI 40MP Compact Premium",p:1599},
  {b:"Fujifilm",t:"X-S20 26.1MP APS-C Mirrorless",p:1299},
  {b:"Panasonic",t:"Lumix S5 IIX 24.2MP Full-Frame",p:2199},
  {b:"GoPro",t:"HERO13 Black 5.3K Action Camera",p:399},
  {b:"GoPro",t:"HERO12 Black 5.3K Action Camera",p:299},
  {b:"DJI",t:"Osmo Pocket 3 Creator Combo 1-inch CMOS",p:529},
  {b:"DJI",t:"Osmo Action 4 Standard Combo 4K",p:299},
  {b:"Insta360",t:"X4 8K 360 Action Camera",p:499},
  {b:"Leica",t:"Q3 61MP Full-Frame Compact",p:5995},
  {b:"Sony",t:"RX100 VII Compact Premium 20.1MP",p:1299},
  {b:"Ricoh",t:"GR IIIx APS-C Compact 24.2MP",p:999},
  {b:"OM System",t:"OM-5 20.4MP Micro Four Thirds",p:1199},
  {b:"Polaroid",t:"Now+ i-Type Instant Camera Black",p:149},
].map((p,i)=>({
  id:`ca-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b, category:"cameras",
  subcategory:p.t.toLowerCase().includes("action")?"action":p.t.toLowerCase().includes("compact")||p.t.toLowerCase().includes("instant")?"compact":"mirrorless",
  price:p.p, originalPrice:Math.random()>0.4?Math.round(p.p*r(1.06,1.18)):undefined,
  images:imgs("camera",5),
  rating:Number(r(4.2,5.0).toFixed(1)), reviewCount:ri(100,14000), stock:ri(2,50),
  badge:p.p>3000?"Pro":p.p<200?"Entry Level":"",
  warranty:"1 Year Manufacturer",
  specs:{Sensor:p.p>1500?"Full-Frame / APS-C BSI CMOS":"APS-C CMOS",Megapixels:p.t.match(/(\d+)MP/)?.[1]+"MP" || "24MP",Video:p.p>1500?"8K / 4K 120fps":"4K 30fps",Stabilization:p.p>600?"5-axis IBIS":"Electronic",Autofocus:p.p>1000?"AI Subject Recognition":"Phase Detect",Connectivity:"USB-C, WiFi 6, Bluetooth 5.0"},
  description:`The ${p.b} ${p.t} delivers professional-grade imagery with advanced autofocus, exceptional video capabilities, and industry-leading sensor technology. Built for photographers and filmmakers who demand the best from every shot.`,
  features:["AI Autofocus Tracking","Eye/Face Detection","Weather Sealing","Dual SD Card Slots","CFexpress Support"],
  tags:[p.b.toLowerCase(),"camera","photography","mirrorless","professional"],
  inBox:[`${p.b} ${p.t}`,"Battery","USB-C Cable","Shoulder Strap","Body Cap","Quick Start Guide"],
}));

// ── GAMING ────────────────────────────────────────────────────────────────────
const gamingData = [
  {b:"Sony",t:"PlayStation 5 Slim Disc Edition",p:449},
  {b:"Sony",t:"PlayStation 5 Digital Edition Slim",p:349},
  {b:"Sony",t:"DualSense Edge Wireless Controller White",p:199},
  {b:"Sony",t:"PlayStation VR2 Headset",p:549},
  {b:"Microsoft",t:"Xbox Series X 2TB Galaxy Black",p:599},
  {b:"Microsoft",t:"Xbox Series X 1TB White",p:499},
  {b:"Microsoft",t:"Xbox Series S 1TB Carbon Black",p:349},
  {b:"Microsoft",t:"Xbox Elite Wireless Controller Series 2 White",p:179},
  {b:"Nintendo",t:"Nintendo Switch 2 OLED Mario Edition",p:499},
  {b:"Nintendo",t:"Nintendo Switch 2 Standard",p:449},
  {b:"Nintendo",t:"Nintendo Switch Lite Coral",p:199},
  {b:"Valve",t:"Steam Deck OLED 1TB Limited Edition",p:749},
  {b:"Asus",t:"ROG Ally X AMD Z1 Extreme 1TB",p:899},
  {b:"Asus",t:"ROG Ally AMD Z1 512GB",p:599},
  {b:"Razer",t:"DeathAdder V3 HyperSpeed Wireless",p:99},
  {b:"Razer",t:"BlackWidow V4 Pro 75% Wireless Keyboard",p:229},
  {b:"Razer",t:"Kraken V4 X Gaming Headset Black",p:79},
  {b:"Razer",t:"Huntsman Elite V3 Analog Keyboard",p:249},
  {b:"SteelSeries",t:"Arctis Nova Pro Wireless X Headset",p:299},
  {b:"SteelSeries",t:"Apex Pro TKL Gen 3 Wireless Keyboard",p:229},
  {b:"SteelSeries",t:"Prime+ Wireless Gaming Mouse",p:129},
  {b:"Logitech",t:"G Pro X Superlight 2 DEX Wireless Mouse",p:159},
  {b:"Logitech",t:"G915 X TKL Lightspeed Wireless Keyboard",p:229},
  {b:"Logitech",t:"G733 Lightspeed Wireless Headset Blue",p:129},
  {b:"Corsair",t:"K100 Air Wireless Mechanical Keyboard",p:249},
  {b:"Corsair",t:"Sabre RGB Pro Champion Wireless Mouse",p:79},
  {b:"HyperX",t:"Cloud III Wireless PS5 Gaming Headset",p:149},
  {b:"8BitDo",t:"Ultimate 2 Wireless Controller Black",p:59},
  {b:"Thrustmaster",t:"T598 Direct Drive Racing Wheel",p:699},
  {b:"Elgato",t:"Stream Deck XL 32-Key Controller",p:249},
  {b:"Elgato",t:"4K X Capture Card PCIe",p:249},
  {b:"Samsung",t:"990 Pro 2TB PCIe 4.0 NVMe M.2 SSD",p:149},
  {b:"WD",t:"Black SN850X 4TB NVMe Gaming SSD",p:279},
  {b:"Nvidia",t:"GeForce RTX 5090 Founders Edition",p:1999},
  {b:"Nvidia",t:"GeForce RTX 5080 Founders Edition",p:999},
  {b:"Nvidia",t:"GeForce RTX 4070 Ti Super FE",p:799},
  {b:"AMD",t:"Radeon RX 9070 XT 16GB GDDR6",p:599},
  {b:"Intel",t:"Core Ultra 9 285K Processor",p:589},
  {b:"AMD",t:"Ryzen 9 9950X Processor",p:699},
  {b:"Corsair",t:"Vengeance DDR5 64GB 6000MHz Kit",p:189},
].map((p,i)=>({
  id:`gm-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b, category:"gaming",
  subcategory:["PlayStation","Xbox","Nintendo","Steam","ROG Ally"].some(x=>p.t.includes(x))?"consoles":p.t.toLowerCase().includes("gpu")||p.t.toLowerCase().includes("rtx")||p.t.toLowerCase().includes("radeon")||p.t.toLowerCase().includes("processor")||p.t.toLowerCase().includes("ddr")?"components":"peripherals",
  price:p.p, originalPrice:Math.random()>0.38?Math.round(p.p*r(1.05,1.22)):undefined,
  images:imgs("gaming",5),
  rating:Number(r(4.1,5.0).toFixed(1)), reviewCount:ri(300,65000), stock:ri(0,100),
  badge:p.p>500?"Flagship":Math.random()>0.7?"Popular":"",
  warranty:["Sony","Microsoft","Nintendo"].includes(p.b)?"1 Year":"2 Year",
  specs:{Platform:p.t.includes("PlayStation")?"PS5":p.t.includes("Xbox")?"Xbox":p.t.includes("Nintendo")?"Nintendo":"PC"},
  description:`${p.b} ${p.t} – Engineered for gaming excellence. Premium build quality, responsive performance, and the features competitive and casual gamers demand. Elevate every gaming session.`,
  features:["Ultra-low Latency","RGB Lighting","Customizable Buttons","Cross-Platform Support","Companion App"],
  tags:[p.b.toLowerCase(),"gaming","games","console"],
  inBox:[`${p.b} ${p.t}`,"USB-C Cable","Documentation"],
}));

// ── WEARABLES ─────────────────────────────────────────────────────────────────
const wearableData = [
  {b:"Apple",t:"Watch Ultra 2 49mm Black Titanium Ocean Band",p:799},
  {b:"Apple",t:"Watch Series 10 46mm Black Aluminum Sport Band",p:429},
  {b:"Apple",t:"Watch Series 10 42mm Rose Gold Aluminum",p:399},
  {b:"Apple",t:"Watch SE 2nd Gen 44mm Midnight Aluminum",p:279},
  {b:"Samsung",t:"Galaxy Watch Ultra 47mm Titanium White",p:599},
  {b:"Samsung",t:"Galaxy Watch 7 44mm Green Aluminum",p:299},
  {b:"Samsung",t:"Galaxy Watch 7 40mm Cream Aluminum",p:279},
  {b:"Samsung",t:"Galaxy Ring Titanium Black Size 7",p:399},
  {b:"Google",t:"Pixel Watch 3 45mm Matte Black Obsidian",p:399},
  {b:"Google",t:"Pixel Watch 3 41mm Polished Silver",p:349},
  {b:"Garmin",t:"Fenix 8 Solar 51mm Titanium Carbon Gray",p:1099},
  {b:"Garmin",t:"Fenix 8 AMOLED 47mm Titanium Black",p:999},
  {b:"Garmin",t:"Epix Pro Gen 2 47mm Titanium Gray",p:899},
  {b:"Garmin",t:"Forerunner 965 GPS Running Watch",p:599},
  {b:"Garmin",t:"Venu 3 GPS Smartwatch French Gray",p:449},
  {b:"Garmin",t:"Instinct 3 Solar Rugged GPS Watch",p:399},
  {b:"Fitbit",t:"Charge 6 Fitness Tracker Obsidian Black",p:159},
  {b:"Fitbit",t:"Sense 2 Advanced Health Watch Shadow Gray",p:249},
  {b:"Withings",t:"ScanWatch Nova 43mm Rose Gold",p:399},
  {b:"Withings",t:"ScanWatch 2 38mm White",p:299},
  {b:"Huawei",t:"Watch GT 5 Pro 46mm Titanium Black",p:329},
  {b:"Xiaomi",t:"Watch S4 Sport AMOLED Midnight Black",p:199},
  {b:"OnePlus",t:"Watch 2R Nordic Blue",p:179},
  {b:"Amazfit",t:"Balance 2 AMOLED Smart Scale Watch",p:249},
  {b:"Polar",t:"Vantage V3 Solar Titanium Black",p:599},
].map((p,i)=>({
  id:`wr-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b, category:"wearables", subcategory:p.t.toLowerCase().includes("ring")?"smart-rings":"smartwatches",
  price:p.p, originalPrice:Math.random()>0.42?Math.round(p.p*r(1.06,1.22)):undefined,
  images:imgs("watch",5),
  rating:Number(r(4.0,5.0).toFixed(1)), reviewCount:ri(200,28000), stock:ri(5,150),
  badge:p.p>599?"Pro":p.p<150?"Budget":"",
  warranty:"1 Year",
  specs:{Display:p.p>300?"AMOLED Always-On Retina":"AMOLED",GPS:"Multi-band L1/L5 GNSS",Health:"ECG, Blood Oxygen, HRV, Skin Temp",Battery:p.p>400?"18 days":p.p>250?"10 days":"7 days",Water_Resistance:"5ATM / WR100",Sensors:"Accelerometer, Gyroscope, Altimeter, Compass"},
  description:`${p.b} ${p.t} – Advanced health monitoring, precision GPS, and smart notifications engineered for athletes and everyday users. Track your fitness, sleep, stress, and health metrics with clinical-grade accuracy.`,
  features:["Sleep Tracking","ECG + Blood Oxygen","Crash Detection","Emergency SOS","Always-On Display"],
  tags:[p.b.toLowerCase(),"smartwatch","wearable","fitness","health"],
  inBox:[`${p.b} ${p.t}`,"Charging Cable","Extra Band","Quick Start Guide"],
}));

// ── SMART HOME ────────────────────────────────────────────────────────────────
const smarthomeData = [
  {b:"Amazon",t:"Echo Show 15 2nd Gen Smart Display 15.6\"",p:279},
  {b:"Amazon",t:"Echo Show 8 3rd Gen 8\" Smart Display",p:149},
  {b:"Amazon",t:"Echo Dot 5th Gen with Clock Glacier White",p:59},
  {b:"Amazon",t:"Echo Hub Smart Home Control Panel 8\"",p:179},
  {b:"Google",t:"Nest Hub Max 10\" Smart Display Chalk",p:229},
  {b:"Google",t:"Nest Mini 2nd Gen Charcoal",p:49},
  {b:"Google",t:"Nest Learning Thermostat 4th Gen Stainless",p:279},
  {b:"Google",t:"Nest Protect Smoke + CO Alarm 2nd Gen",p:119},
  {b:"Philips",t:"Hue Starter Kit White & Color E27 4-Pack",p:199},
  {b:"Philips",t:"Hue Play HDMI Sync Box 4K",p:249},
  {b:"Philips",t:"Hue Gradient Lightstrip 2m Base Kit",p:199},
  {b:"Ring",t:"Video Doorbell Pro 2 HD 1536p",p:249},
  {b:"Ring",t:"Floodlight Cam Wired Pro 3D Motion",p:249},
  {b:"Ring",t:"Indoor Cam 2nd Gen Plug-in",p:59},
  {b:"Arlo",t:"Pro 5S 2K Plus Wireless Camera 4-Pack",p:599},
  {b:"Arlo",t:"Essential 2K Outdoor Security Camera",p:99},
  {b:"Eufy",t:"S350 4K Dual-Cam Outdoor Cam",p:129},
  {b:"iRobot",t:"Roomba Combo j9+ AI Self-Empty Robot",p:999},
  {b:"Roborock",t:"S8 MaxV Ultra Robot Vacuum & Mop",p:1599},
  {b:"Dreame",t:"X40 Ultra Complete Robot Vacuum",p:1299},
  {b:"Yale",t:"Assure Lock 2 Smart Deadbolt Wi-Fi",p:249},
  {b:"Schlage",t:"Encode Plus Apple Home Key Smart Lock",p:329},
  {b:"Sonos",t:"Arc Ultra Premium Dolby Atmos Soundbar",p:999},
  {b:"Sonos",t:"Era 300 True Spatial Audio Speaker",p:449},
  {b:"Meross",t:"Smart Plug Mini 16A Wi-Fi 4-Pack",p:39},
  {b:"Kasa",t:"Smart Light Switch 3-Way EP25 2-Pack",p:59},
  {b:"Lutron",t:"Caseta Smart Dimmer Switch 3-Pack",p:169},
  {b:"Aqara",t:"Hub M3 Matter Smart Home Gateway",p:89},
  {b:"SwitchBot",t:"Hub 2 Smart IR + Matter Gateway",p:69},
  {b:"Govee",t:"RGBIC LED Strip Lights 16.4ft Wi-Fi",p:39},
].map((p,i)=>({
  id:`sh-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b, category:"smart-home", subcategory:"smarthome",
  price:p.p, originalPrice:Math.random()>0.42?Math.round(p.p*r(1.05,1.22)):undefined,
  images:imgs("smarthome",5),
  rating:Number(r(4.0,5.0).toFixed(1)), reviewCount:ri(400,55000), stock:ri(10,300),
  badge:p.p>500?"Smart Choice":p.p<50?"Best Value":"",
  warranty:"1 Year",
  specs:{Protocol:"WiFi 6 / Zigbee / Z-Wave / Matter / Thread",Voice:"Amazon Alexa, Google Assistant, Apple Siri",App:"iOS & Android",Power:p.t.toLowerCase().includes("wireless")?"Battery":"Plug-in"},
  description:`${p.b} ${p.t} – Transform your home with intelligent automation. Easy setup in minutes, works with all major ecosystems, and delivers genuine convenience to your daily life. Control from anywhere.`,
  features:["Matter Protocol Compatible","Works with Voice Assistants","Remote Control via App","Scheduling & Automation","Energy Monitoring"],
  tags:[p.b.toLowerCase(),"smart home","iot","automation","alexa"],
  inBox:[`${p.b} ${p.t}`,"Power Adapter","Quick Setup Guide"],
}));

// ── ACCESSORIES (cables, cases, chargers, hubs) ─────────────────────────────
const accessoryData = [
  {b:"Apple",t:"MagSafe Charger USB-C 15W 1m",p:39},{b:"Apple",t:"30W USB-C Power Adapter",p:49},
  {b:"Apple",t:"140W USB-C Power Adapter",p:99},{b:"Apple",t:"MagSafe Battery Pack",p:99},
  {b:"Apple",t:"iPhone 16 Pro Clear Case MagSafe",p:59},{b:"Apple",t:"Magic Keyboard Touch ID USB-C",p:99},
  {b:"Apple",t:"Magic Mouse USB-C Black",p:89},{b:"Apple",t:"Magic Trackpad USB-C White",p:149},
  {b:"Anker",t:"MagGo 15W Qi2 Wireless Charger Pad",p:35},{b:"Anker",t:"Prime 250W 6-Port GaN Charger",p:99},
  {b:"Anker",t:"737 Power Bank 24000mAh 140W PD",p:79},{b:"Anker",t:"Prime 27650mAh 250W Power Bank",p:109},
  {b:"Belkin",t:"BoostCharge Pro 3-in-1 MagSafe Stand",p:149},{b:"Belkin",t:"BoostCharge 108W 4-Port GaN Charger",p:89},
  {b:"Spigen",t:"Ultra Hybrid MagFit iPhone 16 Pro",p:19},{b:"Spigen",t:"Tough Armor MagSafe iPhone 16 Pro Max",p:29},
  {b:"Nomad",t:"Modern Leather Case iPhone 16 Pro Max",p:59},{b:"Casetify",t:"Ultra Impact Case MagSafe iPhone 16 Pro",p:89},
  {b:"Peak Design",t:"Everyday Case V2 iPhone 16 Pro Black",p:79},{b:"dbrand",t:"Grip Case for iPhone 16 Pro Black",p:55},
  {b:"ESR",t:"Tempered Glass 3-Pack iPhone 16 Pro Max",p:19},{b:"Zagg",t:"InvisibleShield Glass Elite + Privacy",p:49},
  {b:"Logitech",t:"MX Master 3S Silent Wireless Mouse",p:99},{b:"Logitech",t:"MX Keys S Wireless Backlit Keyboard",p:109},
  {b:"Logitech",t:"MX Mechanical Mini Wireless Keyboard",p:149},{b:"Logitech",t:"M750 Silent Wireless Mouse",p:49},
  {b:"Baseus",t:"GaN5 Pro 140W 4-Port Desktop Charger",p:69},{b:"Baseus",t:"120W USB-C 6-in-1 Laptop Hub",p:59},
  {b:"Ugreen",t:"Nexode Pro 160W GaN Charger",p:79},{b:"Ugreen",t:"USB-C Hub 9-in-1 Triple Display",p:69},
  {b:"CalDigit",t:"TS4 Thunderbolt 4 Dock 18-Port",p:349},{b:"OWC",t:"Thunderbolt Hub 4-Port",p:149},
  {b:"Satechi",t:"Thunderbolt 4 Multimedia Pro Hub",p:229},{b:"Twelve South",t:"HiRise 3 Deluxe MagSafe Stand",p:99},
  {b:"mophie",t:"Snap+ MagSafe Wireless Charging Pad 15W",p:49},{b:"Moment",t:"Macro Lens Kit iPhone 16 Pro",p:99},
  {b:"Samsung",t:"45W Super Fast Charger USB-C EP-TA845",p:49},{b:"Samsung",t:"25W Travel Adapter USB-C",p:29},
  {b:"Sony",t:"BC-TRW Battery Charger for Alpha Series",p:59},{b:"Razer",t:"USB-C 240W Braided Cable 2m",p:29},
].map((p,i)=>({
  id:`ac-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b, category:"accessories", subcategory:p.t.toLowerCase().includes("case")?"cases":p.t.toLowerCase().includes("charger")||p.t.toLowerCase().includes("magSafe")||p.t.toLowerCase().includes("power")?"chargers":p.t.toLowerCase().includes("hub")||p.t.toLowerCase().includes("dock")?"hubs":"accessories",
  price:p.p, originalPrice:Math.random()>0.4?Math.round(p.p*r(1.05,1.28)):undefined,
  images:imgs("accessor",5),
  rating:Number(r(4.0,5.0).toFixed(1)), reviewCount:ri(100,35000), stock:ri(20,500),
  badge:p.p<30?"Great Value":Math.random()>0.72?"Best Seller":"",
  warranty:"1 Year",
  specs:{Compatibility:"Universal / Device Specific",Material:"Premium Grade"},
  description:`${p.b} ${p.t} – Premium quality accessory built to the highest standard. Designed for maximum compatibility, durability, and performance. The perfect complement to your devices.`,
  features:["MagSafe / Qi2 Compatible","Universal Compatibility","Premium Materials","Compact Design"],
  tags:[p.b.toLowerCase(),"accessory","charger","cable"],
  inBox:[`${p.b} ${p.t}`,"Documentation"],
}));

// ── NETWORKING ────────────────────────────────────────────────────────────────
const networkData = [
  {b:"ASUS",t:"RT-BE96U WiFi 7 Quad-Band 19Gbps Router",p:599},
  {b:"TP-Link",t:"Archer BE800 WiFi 7 Tri-Band 19Gbps",p:399},
  {b:"Netgear",t:"Nighthawk RS700S WiFi 7 Router",p:699},
  {b:"Eero",t:"Max 7 WiFi 7 Mesh System 3-Pack",p:699},
  {b:"Eero",t:"Pro 6E Mesh WiFi 6E 3-Pack",p:449},
  {b:"ASUS",t:"ZenWiFi Pro ET12 WiFi 6E Mesh 2-Pack",p:499},
  {b:"TP-Link",t:"Deco BE85 WiFi 7 Mesh 3-Pack",p:599},
  {b:"Google",t:"Nest WiFi Pro 6E Tri-Band 3-Pack",p:399},
  {b:"Ubiquiti",t:"UniFi Dream Machine Pro Max",p:599},
  {b:"Synology",t:"RT6600ax WiFi 6 Tri-Band Router",p:349},
  {b:"WD",t:"My Cloud EX4100 Expert Series 4-Bay NAS",p:499},
  {b:"Synology",t:"DiskStation DS923+ 4-Bay NAS",p:599},
  {b:"QNAP",t:"TS-464 4-Bay NAS Intel N5105",p:499},
  {b:"Netgear",t:"GS308E 8-Port Pro Gigabit Switch",p:69},
  {b:"Ubiquiti",t:"UniFi Switch 24 PoE Gen 2",p:599},
].map((p,i)=>({
  id:`nw-${i+1}`, slug:makeSlug(`${p.b}-${p.t}`),
  title:`${p.b} ${p.t}`, brand:p.b, category:"networking", subcategory:p.t.toLowerCase().includes("nas")?"nas":p.t.toLowerCase().includes("switch")?"switches":"routers",
  price:p.p, originalPrice:Math.random()>0.4?Math.round(p.p*r(1.05,1.2)):undefined,
  images:imgs("router",5),
  rating:Number(r(4.1,5.0).toFixed(1)), reviewCount:ri(100,9000), stock:ri(5,80),
  badge:p.p>500?"Enterprise Grade":"",
  warranty:"2 Year",
  specs:{Standard:p.t.includes("7")?"WiFi 7 (802.11be)":p.t.includes("6E")?"WiFi 6E (802.11ax)":"WiFi 6",Speed:p.t.includes("19Gbps")?"19 Gbps":"Up to 11 Gbps",Ports:"4x Gigabit LAN + WAN",Security:"WPA3, Firewall, VPN"},
  description:`${p.b} ${p.t} – Enterprise-grade networking for homes and offices. Blazing-fast Wi-Fi 7 speeds, robust security features, and seamless coverage for every room.`,
  features:["WiFi 7 / 6E","Mesh Ready","WPA3 Security","QoS Prioritization","Easy App Setup"],
  tags:[p.b.toLowerCase(),"networking","wifi","router","internet"],
  inBox:[`${p.b} ${p.t}`,"Power Adapter","Ethernet Cable","Quick Setup Guide"],
}));

// ── ALL PRODUCTS ──────────────────────────────────────────────────────────────
export const ALL_PRODUCTS = [
  ...smartphones, ...laptops, ...audioProds, ...tabletData,
  ...tvData, ...cameraData, ...gamingData, ...wearableData,
  ...smarthomeData, ...accessoryData, ...networkData,
];

export const CATEGORIES = [
  { id:"smartphones", label:"Smartphones",  icon:"📱", description:"iPhones, Android, flagship & budget" },
  { id:"laptops",     label:"Laptops",       icon:"💻", description:"MacBooks, gaming, ultrabooks" },
  { id:"audio",       label:"Audio",         icon:"🎧", description:"Headphones, earbuds, speakers" },
  { id:"tablets",     label:"Tablets",       icon:"📲", description:"iPads, Android tablets, 2-in-1s" },
  { id:"tvs",         label:"TVs",           icon:"📺", description:"OLED, QLED, 4K, 8K televisions" },
  { id:"monitors",    label:"Monitors",      icon:"🖥️",  description:"Gaming, professional, ultrawide" },
  { id:"cameras",     label:"Cameras",       icon:"📷", description:"Mirrorless, action, instant" },
  { id:"gaming",      label:"Gaming",        icon:"🎮", description:"Consoles, controllers, peripherals" },
  { id:"wearables",   label:"Wearables",     icon:"⌚", description:"Smartwatches, fitness trackers" },
  { id:"smart-home",  label:"Smart Home",    icon:"🏠", description:"Voice assistants, smart lighting" },
  { id:"accessories", label:"Accessories",   icon:"🔌", description:"Cases, cables, chargers, hubs" },
  { id:"networking",  label:"Networking",    icon:"📡", description:"WiFi 7 routers, NAS, switches" },
];

export const BRANDS = [...new Set(ALL_PRODUCTS.map(p=>p.brand))].sort();

export function getProducts({ category, brand, q, sort="relevance", minPrice, maxPrice, minRating, page=1, limit=24 }={}) {
  let products = [...ALL_PRODUCTS];
  if (category) products = products.filter(p=>p.category===category||p.subcategory===category);
  if (brand) products = products.filter(p=>p.brand.toLowerCase()===brand.toLowerCase());
  if (q) {
    const ql = q.toLowerCase().trim();
    products = products.filter(p=>
      p.title.toLowerCase().includes(ql)||
      p.brand.toLowerCase().includes(ql)||
      p.category.includes(ql)||
      (p.tags||[]).some(t=>t.includes(ql))||
      (p.description||"").toLowerCase().includes(ql)
    );
  }
  if (minPrice) products = products.filter(p=>p.price>=Number(minPrice));
  if (maxPrice) products = products.filter(p=>p.price<=Number(maxPrice));
  if (minRating) products = products.filter(p=>p.rating>=Number(minRating));
  const sorted = {
    price_asc:(a,b)=>a.price-b.price,
    price_desc:(a,b)=>b.price-a.price,
    rating:(a,b)=>b.rating-a.rating,
    popular:(a,b)=>b.reviewCount-a.reviewCount,
    discount:(a,b)=>(b.originalPrice?b.originalPrice-b.price:0)-(a.originalPrice?a.originalPrice-a.price:0),
    newest:()=>Math.random()-0.5,
    relevance:(a,b)=>b.reviewCount-a.reviewCount,
  };
  products.sort(sorted[sort]||sorted.relevance);
  const total = products.length;
  const totalPages = Math.ceil(total/limit);
  return { products: products.slice((page-1)*limit, page*limit), total, page, totalPages, limit };
}

export function getProductBySlug(slug) {
  return ALL_PRODUCTS.find(p=>p.slug===slug)||null;
}

export function getSuggestions(q, max=8) {
  if (!q||q.length<2) return [];
  const ql = q.toLowerCase();
  const seen = new Set();
  const out = [];
  for (const p of ALL_PRODUCTS) {
    if (out.length>=max) break;
    if (p.title.toLowerCase().includes(ql) && !seen.has(p.title)) { seen.add(p.title); out.push(p.title); }
    if (p.brand.toLowerCase().startsWith(ql) && !seen.has(p.brand)) { seen.add(p.brand); out.push(p.brand); }
  }
  return out.slice(0,max);
}

export function getRelated(product, max=8) {
  return ALL_PRODUCTS.filter(p=>p.id!==product.id&&p.category===product.category).sort((a,b)=>b.rating-a.rating).slice(0,max);
}

export function getRecentlyViewed(ids=[]) {
  return ids.map(id=>ALL_PRODUCTS.find(p=>p.id===id)).filter(Boolean);
}

export function getFeaturedProducts(limit=12) {
  return ALL_PRODUCTS.filter(p=>p.badge==="Premium"||p.badge==="New"||p.badge==="Hot"||p.badge==="Best Seller").sort((a,b)=>b.reviewCount-a.reviewCount).slice(0,limit);
}

export function getTopDeals(limit=12) {
  return ALL_PRODUCTS.filter(p=>p.originalPrice).sort((a,b)=>(b.originalPrice-b.price)-(a.originalPrice-a.price)).slice(0,limit);
}

export function getByCategory(category, limit=8) {
  return ALL_PRODUCTS.filter(p=>p.category===category).sort((a,b)=>b.reviewCount-a.reviewCount).slice(0,limit);
}

export const HERO_SLIDES = [
  {img:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1440&q=85&fit=crop",headline:"Galaxy S25 Ultra",subtext:"Galaxy AI. Snapdragon 8 Elite. 200MP.",ctas:[{label:"Shop Now",link:"/search?brand=Samsung&category=smartphones"},{label:"Compare",link:"/search?category=smartphones"}],badge:"New 2025"},
  {img:"https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1440&q=85&fit=crop",headline:"iPhone 16 Pro Max",subtext:"A18 Pro. Camera Control. Titanium.",ctas:[{label:"Buy iPhone",link:"/search?brand=Apple&category=smartphones"},{label:"All iPhones",link:"/search?brand=Apple"}],badge:"Apple Pick"},
  {img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1440&q=85&fit=crop",headline:"MacBook Pro M4 Max",subtext:"22-hour battery. Studio-grade performance.",ctas:[{label:"Shop MacBooks",link:"/search?brand=Apple&category=laptops"},{label:"Compare Models",link:"/compare"}],badge:"Best Laptop"},
  {img:"https://images.unsplash.com/photo-1593784842333-a8c8e5b6e8c0?w=1440&q=85&fit=crop",headline:"LG C4 OLED 77\"",subtext:"Perfect black. 120Hz. Dolby Vision IQ.",ctas:[{label:"Shop TVs",link:"/search?category=tvs"},{label:"OLED vs QLED",link:"/guides/oled-vs-qled"}],badge:"#1 TV 2024"},
  {img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1440&q=85&fit=crop",headline:"Sony WH-1000XM6",subtext:"Industry-leading ANC. 40-hour battery.",ctas:[{label:"Shop Audio",link:"/search?category=audio"},{label:"All Headphones",link:"/search?subcategory=headphones"}],badge:"#1 ANC"},
  {img:"https://images.unsplash.com/photo-1538481199005-9709dbee9c0c?w=1440&q=85&fit=crop",headline:"PlayStation 5 — Play Has No Limits",subtext:"4K 120fps. Ray tracing. DualSense.",ctas:[{label:"Shop Gaming",link:"/search?category=gaming"},{label:"New Releases",link:"/search?category=gaming&sort=newest"}],badge:"Next-Gen"},
];

export default ALL_PRODUCTS;
