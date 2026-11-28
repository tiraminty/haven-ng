const properties = [
    // LEKKI — 5 PROPERTIES
    {
        id: 1,
        name: "The Royal Residence",
        location: "Lekki Phase 1, Lagos",
        price: "₦185,000,000",
        priceValue: 185000000,
        propertyType: "house",
        bedrooms: 5,
        bathrooms: 6,
        image: "/images/properties/house-1.jpg",
        type: "For Sale",
        description: "A stunning luxury residence in the heart of Lekki Phase 1, featuring spacious interiors, elegant finishes and premium living spaces."
    },
    {
        id: 4,
        name: "The Palm Residence",
        location: "Lekki Phase 1, Lagos",
        price: "₦95,000,000",
        priceValue: 95000000,
        propertyType: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        image: "/images/properties/house-2.jpg",
        type: "For Sale",
        description: "A beautifully designed apartment with contemporary finishes, spacious rooms and convenient access to lifestyle amenities."
    },
    {
        id: 5,
        name: "The Azure Duplex",
        location: "Chevron Drive, Lekki",
        price: "₦145,000,000",
        priceValue: 145000000,
        propertyType: "duplex",
        bedrooms: 4,
        bathrooms: 5,
        image: "/images/properties/house-3.jpg",
        type: "For Sale",
        description: "A stylish duplex offering generous living spaces, modern architecture and a comfortable family-friendly environment."
    },
    {
        id: 6,
        name: "The Emerald Haven",
        location: "Ikate, Lekki",
        price: "₦75,000,000",
        priceValue: 75000000,
        propertyType: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        image: "/images/properties/house-1.jpg",
        type: "For Sale",
        description: "An elegant apartment with a thoughtful layout, refined interiors and easy access to major destinations."
    },
    {
        id: 7,
        name: "The Grand Palm Estate",
        location: "Ajah, Lagos",
        price: "₦110,000,000",
        priceValue: 110000000,
        propertyType: "house",
        bedrooms: 4,
        bathrooms: 4,
        image: "/images/properties/house-2.jpg",
        type: "For Sale",
        description: "A spacious contemporary home designed for comfortable family living, with beautiful finishes and welcoming interiors."
    },

    // VICTORIA ISLAND — 4 PROPERTIES
    {
        id: 2,
        name: "The Ivory Estate",
        location: "Victoria Island, Lagos",
        price: "₦250,000,000",
        priceValue: 250000000,
        propertyType: "house",
        bedrooms: 6,
        bathrooms: 7,
        image: "/images/properties/house-2.jpg",
        type: "For Sale",
        description: "An exquisite luxury home in prestigious Victoria Island, offering modern amenities and breathtaking views."
    },
    {
        id: 8,
        name: "The Sterling Apartments",
        location: "Victoria Island, Lagos",
        price: "₦135,000,000",
        priceValue: 135000000,
        propertyType: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        image: "/images/properties/house-3.jpg",
        type: "For Sale",
        description: "A premium apartment featuring sophisticated interiors, excellent facilities and a prime location."
    },
    {
        id: 9,
        name: "The Opal Residence",
        location: "Oniru, Victoria Island",
        price: "₦175,000,000",
        priceValue: 175000000,
        propertyType: "duplex",
        bedrooms: 4,
        bathrooms: 5,
        image: "/images/properties/house-1.jpg",
        type: "For Sale",
        description: "A refined residence combining contemporary architecture with generous spaces and upscale finishes."
    },
    {
        id: 10,
        name: "The Platinum Suites",
        location: "Victoria Island, Lagos",
        price: "₦85,000,000",
        priceValue: 85000000,
        propertyType: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        image: "/images/properties/house-2.jpg",
        type: "For Sale",
        description: "A modern apartment offering stylish living spaces and convenient access to Victoria Island's business district."
    },

    // IKOYI — 3 PROPERTIES
    {
        id: 11,
        name: "The Parkview Residence",
        location: "Parkview Estate, Ikoyi",
        price: "₦320,000,000",
        priceValue: 320000000,
        propertyType: "house",
        bedrooms: 5,
        bathrooms: 6,
        image: "/images/properties/house-3.jpg",
        type: "For Sale",
        description: "An exceptional luxury home in Parkview Estate, featuring spacious interiors and an exclusive residential setting."
    },
    {
        id: 12,
        name: "The Crown Apartments",
        location: "Ikoyi, Lagos",
        price: "₦160,000,000",
        priceValue: 160000000,
        propertyType: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        image: "/images/properties/house-1.jpg",
        type: "For Sale",
        description: "An elegant apartment with premium finishes, thoughtfully designed spaces and a prestigious address."
    },
    {
        id: 13,
        name: "The Wellington House",
        location: "Old Ikoyi, Lagos",
        price: "₦280,000,000",
        priceValue: 280000000,
        propertyType: "duplex",
        bedrooms: 5,
        bathrooms: 6,
        image: "/images/properties/house-2.jpg",
        type: "For Sale",
        description: "A sophisticated duplex combining timeless design, generous living areas and modern comforts."
    },

    // ABUJA — 4 PROPERTIES
    {
        id: 3,
        name: "The Grand Residence",
        location: "Maitama, Abuja",
        price: "₦120,000,000",
        priceValue: 120000000,
        propertyType: "house",
        bedrooms: 4,
        bathrooms: 5,
        image: "/images/properties/house-3.jpg",
        type: "For Sale",
        description: "A beautiful family home in the serene environment of Abuja, perfect for those seeking a peaceful retreat."
    },
    {
        id: 14,
        name: "The Capital Heights",
        location: "Asokoro, Abuja",
        price: "₦210,000,000",
        priceValue: 210000000,
        propertyType: "duplex",
        bedrooms: 5,
        bathrooms: 6,
        image: "/images/properties/house-1.jpg",
        type: "For Sale",
        description: "A prestigious duplex featuring elegant architecture, spacious rooms and refined contemporary finishes."
    },
    {
        id: 15,
        name: "The Cedar Apartments",
        location: "Gwarinpa, Abuja",
        price: "₦65,000,000",
        priceValue: 65000000,
        propertyType: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        image: "/images/properties/house-2.jpg",
        type: "For Sale",
        description: "A comfortable modern apartment with practical layouts, stylish interiors and a welcoming atmosphere."
    },
    {
        id: 16,
        name: "The Summit Residence",
        location: "Jabi, Abuja",
        price: "₦155,000,000",
        priceValue: 155000000,
        propertyType: "house",
        bedrooms: 4,
        bathrooms: 5,
        image: "/images/properties/house-3.jpg",
        type: "For Sale",
        description: "A contemporary family residence offering spacious interiors, quality finishes and convenient access to local amenities."
    }
];

export default properties;