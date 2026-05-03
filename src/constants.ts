export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  material: string;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Geometric Twin Studs",
    price: 145000,
    category: "Diamond Earrings",
    material: "18K Gold",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugmyel7oyZ0f9oe2Am5nha-kFg70tSri4jPObkljD4Xs2zzzOM_bMqOyJ6eDHwfr-3McCHhJxhn5_srTwRTts6jNxOVitZEwuRGj_u8997gO9vBI5Ebcfc5f3oB-Cl3xF8-CYEpi7MUy-FubfCL3UHkIiPFMKDrBF7k2jwJjrn-bZflWBNT2Duhi5R8Up_5u9hlC7DpMhBcgjNs0VipMlayIap9jXAuapKu0GLS7mHixWvLdxu1_Z_rb0_yAijUnzVv7egRljg",
    description: "Elegance captured in the brilliant fire of curated diamonds, designed to be passed down through generations."
  },
  {
    id: "2",
    name: "Modern Prism Studs",
    price: 98000,
    category: "Diamond Studs",
    material: "18K Gold",
    image: "https://lh3.googleusercontent.com/aida/ADBb0uhwkruNuhoAI_r_Eu4iMr7x5FdBhc9cOqIScqtsVJG2Ip8W3t2A5ptSNmSChP9SJU6pcfa7-iC_n-Wmr1UwxTjbKW_uMbjClBmCOnP3cVt2XTYuhxKcfUY2uOwCZ9eCSGdhk0qtKNHhFYR3wwMRn4MaREyb7udJ-tpNk349HgZX3g854DvsgADr5vdki8UmthfWajt3QiT6bLQcBWoamfdkucJI7qAJYGZ9QuZ9adOUh9o15CDNo5OQam5_FHTjEQwSjh7qTt0",
    description: "Angular lines of 18k yellow gold contrast beautifully with the sparkle of central diamonds."
  },
  {
    id: "3",
    name: "Royal Clover Drops",
    price: 210000,
    category: "Drop Earrings",
    material: "Platinum",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugwxR40GJf-O7MqERZW-M_q952CImFuEnkKAwAl8pnWMSUqGYYGZiFv-oGPJbCVlYSUP7nCYBApur-VXq391GmGhHD-9l9VHRPOW6tBWhMmckE8VIxRVbDGvGvsUUlSEYfHNaWjGAXfRdxTcSPja4YFejAjCmWyzA9DL_qBtchmGp2qcbIVXZnQ0SRzwN54atFMnxAFdA_dW3PnQFUw2SXAQUctdAZIr4TkoL6oz8B-HGj94FWTN5g0lndHIgDPITCYubHV2250",
    description: "Vertical stack of three delicate flower motifs centered with large brilliant-cut diamonds."
  },
  {
    id: "4",
    name: "Regal Crest Drops",
    price: 185000,
    category: "Drop Earrings",
    material: "18K Rose Gold",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugWc8jXNKcQ15GtW0GfNBDIp2i0Gc8rwfFqCsSjzwp3-hD0LhDqadSnDTkEgo7zGcYNRImMadPQ9Z__YoiORRAlKuoe1WWsmUlC8zEY6egX7ZDj6sTsBovtlL1HaX_V8WRCWbXnZHJwZs4dBqT0-Uu7HUWlWWBqZ_09JqRpCoH9P-pcbfyN6JDbxrnNZ1MtiboaxUXs0P3vMOVJC__1j5FImiZ30IJuKui6NLOBXyjC3LQDJJ-uZVeL45zWcELJgu86Gv5XSN0l",
    description: "Rose gold hearts paved with shimmering micro-diamonds suspended in a romantic design."
  },
  {
    id: "5",
    name: "Double Heart Drops",
    price: 76000,
    category: "Drop Earrings",
    material: "18K Gold",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugHgQGSJgdT9BwNUT6tVLnzlXh5SbBOcksAX_pxt4UhstwmDLXDiDcggE9RbHMAWs_2g_lkNfTXU3cifuWU6t2EJrEEW_Ej7xi3Voio9qjad7AEYxgl1oZPi3SH2ZREuFmKB2DCb_vwxWxH32GkHlLx5kz0RfAgt6g87Dj4cwZqaqxBXPFKDH4PC938Ch78W2-4Y4Nk4JYORpraraxRQitxfyF0YDEfyCQClNeUZCm1rtJwAPqsU8U4SlLZUJa3_qiXwCkZCLFo",
    description: "Minimalist classic triangle diamond studs for a modern take on traditional luxury."
  },
  {
    id: "6",
    name: "Diamond Rhombus Studs",
    price: 82000,
    category: "Diamond Studs",
    material: "18K Gold",
    image: "https://lh3.googleusercontent.com/aida/ADBb0uiAsp5Ddo-mE6hlw2wgR-srRgHibIrirw-F0jT24_LPqukQaI2mdEO6nLlMEHKUnl645Ew-y7cpfKM53BvjFTQe1UTzPnqdBRplMFk0u-iaoJvthfdBNCFHNRECB1-k_p6BZ6kMuiHXYNzHCmlrdm6RAKR5TU2YMusBJpCZk-SutABtoMabfQsdvdtqeQfoO1yTOMHuSYUECSPs38sPdFqgodpesirjDWzjJHt6If_vM8EAvTStzvjStTqoZjGCgL7pTc0MGfYk",
    description: "Exquisite rhombus shaped diamond studs with high precision craftmanship."
  },
  {
    id: "7",
    name: "Timeless Solitaire Ring",
    price: 150000,
    oldPrice: 180000,
    category: "Rings",
    material: "18K Gold",
    image: "https://lh3.googleusercontent.com/aida/ADBb0uj9Z0i0jYtP1m5D0uY6L3JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k7JkY-M6X7-Y9jP1k-O1k", // Note: The product detail image shows a ring.
    description: "Exquisitely crafted 18K yellow gold ring featuring a brilliant GIA certified solitaire diamond."
  }
];
