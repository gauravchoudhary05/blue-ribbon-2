"use client";

import { useState } from "react";

/* ─── Types ─── */
interface MenuItem {
    name: string;
    price: string;
    tag?: string;
}

interface MenuCategory {
    id: string;
    label: string;
    icon: string;
    items: MenuItem[];
}

/* ─── Full Real Menu Data from blue-ribbon.txt ─── */
const menuData: MenuCategory[] = [
    {
        id: "coffee",
        label: "Coffee & Tea",
        icon: "☕",
        items: [
            { name: "Espresso", price: "₹80" },
            { name: "Americano", price: "₹100" },
            { name: "Cappuccino", price: "₹150", tag: "Popular" },
            { name: "Latte", price: "₹160" },
            { name: "Mocha", price: "₹170" },
            { name: "Irish Coffee", price: "₹180" },
            { name: "Cold Coffee", price: "₹170" },
            { name: "Hot Chocolate", price: "₹150", tag: "Must Try" },
            { name: "Masala Milk Tea", price: "₹80" },
            { name: "Plain Milk Tea", price: "₹70" },
            { name: "Lemon Red Tea", price: "₹60" },
            { name: "Green Tea", price: "₹60" },
            { name: "Blue Flower Tea", price: "₹120" },
            { name: "Hibiscus Flower Tea", price: "₹120" },
        ],
    },
    {
        id: "bakery",
        label: "Bakery & Sweets",
        icon: "🥐",
        items: [
            { name: "Blueberry Cheesecake (Cold)", price: "₹120", tag: "Best Seller" },
            { name: "Caramel Custard", price: "₹80", tag: "Popular" },
            { name: "Chocolate Brownie", price: "₹60" },
            { name: "Fruit Danish", price: "₹90" },
            { name: "Chocolate Danish", price: "₹100" },
            { name: "Pastry", price: "₹100" },
            { name: "Mousse Cake", price: "₹80" },
            { name: "Swiss Roll", price: "₹80" },
            { name: "Eclairs", price: "₹60" },
            { name: "Lamington", price: "₹80" },
            { name: "Cupcakes", price: "₹50" },
            { name: "Muffin", price: "₹50" },
            { name: "Doughnuts", price: "₹60" },
            { name: "Rum Ball", price: "₹50" },
            { name: "Cake Pop", price: "₹40" },
            { name: "Plain Croissant", price: "₹120" },
            { name: "Cheese Croissant", price: "₹150" },
            { name: "Chicken Puff", price: "₹70" },
            { name: "Veg Puff", price: "₹60" },
            { name: "Chicken Quiche", price: "₹60" },
        ],
    },
    {
        id: "breakfast",
        label: "Breakfast",
        icon: "🍳",
        items: [
            { name: "English Breakfast", price: "₹300", tag: "Popular" },
            { name: "Pancakes", price: "₹220" },
            { name: "Waffles", price: "₹250" },
            { name: "French Toast", price: "₹200" },
        ],
    },
    {
        id: "sandwiches",
        label: "Sandwiches & Bites",
        icon: "🥪",
        items: [
            { name: "Veg Sandwich", price: "₹170" },
            { name: "Chicken Sandwich", price: "₹180" },
            { name: "Ham & Cheese (Bread)", price: "₹200" },
            { name: "Ham & Cheese (Croissant)", price: "₹250", tag: "Popular" },
            { name: "Grilled Cheese Sandwich", price: "₹180" },
            { name: "Club Sandwich", price: "₹280" },
            { name: "French Fries", price: "₹200" },
            { name: "Cheesy Fries", price: "₹230" },
            { name: "Cheesy Nachos", price: "₹200" },
            { name: "Honey Chilli Potato", price: "₹250" },
            { name: "Crispy Fried Chicken", price: "₹280" },
            { name: "Sticky Chicken Wings", price: "₹250" },
            { name: "Falafel & Hummus", price: "₹180" },
            { name: "Bacon Wrapped Prawns", price: "₹300" },
        ],
    },
    {
        id: "meals",
        label: "Meals & Pizza",
        icon: "🍕",
        items: [
            { name: "Roast Chicken", price: "₹350" },
            { name: "Crispy Pork Belly (Thai)", price: "₹370" },
            { name: "Thai Red Curry (Chicken)", price: "₹320" },
            { name: "Fish & Chips", price: "₹320" },
            { name: "Pan Fried Fish", price: "₹360" },
            { name: "Lasagna (Chicken)", price: "₹260" },
            { name: "Spaghetti Bolognese", price: "from ₹250" },
            { name: "Alfredo Pasta (Veg)", price: "₹200" },
            { name: "Marinara Pasta (Veg)", price: "₹200" },
            { name: "Classic Margarita Pizza", price: "₹250" },
            { name: "Veggies Lovers Pizza", price: "₹320" },
            { name: "BBQ Chicken Pizza", price: "₹350", tag: "Popular" },
            { name: "Pork Pepperoni Pizza", price: "₹380" },
        ],
    },
    {
        id: "asian",
        label: "Asian Corner",
        icon: "🥟",
        items: [
            { name: "Chicken Dumpling (Steamed)", price: "₹180" },
            { name: "Chicken Dumpling (Fried)", price: "₹210" },
            { name: "Pork Dumpling (Steamed)", price: "₹190" },
            { name: "Shillong Noodle Soup", price: "from ₹200" },
            { name: "Chicken Open Bao", price: "₹250" },
            { name: "Crispy Porkbelly Open Bao", price: "₹260" },
            { name: "Chicken Satay", price: "₹260" },
            { name: "Shillong Fried Rice", price: "from ₹200" },
            { name: "Shillong Fried Noodles", price: "from ₹180" },
            { name: "Khow Suey (Chicken)", price: "₹300" },
        ],
    },
    {
        id: "drinks",
        label: "Cold Drinks",
        icon: "🥤",
        items: [
            { name: "Chocolate Milkshake", price: "₹170" },
            { name: "Blueberry Milkshake", price: "₹160" },
            { name: "Strawberry Milkshake", price: "₹160" },
            { name: "Oreo Shake", price: "₹180", tag: "Popular" },
            { name: "Lemon Ice Tea", price: "₹160" },
            { name: "Peach Ice Tea", price: "₹160" },
            { name: "Mint Mojito", price: "₹170" },
            { name: "Passion Fruit Cooler", price: "₹170" },
            { name: "Pinkberry Cooler", price: "₹170" },
            { name: "Fresh Fruit Juice", price: "₹200" },
            { name: "Lemonade Soda", price: "₹150" },
            { name: "Boba Bubble Tea", price: "₹180" },
        ],
    },
];

/* ─── Menu Item Row ─── */
function MenuItemRow({ item }: { item: MenuItem }) {
    return (
        <div className="flex items-baseline justify-between py-3 group">
            <div className="flex items-center gap-2 min-w-0">
                <span className="text-[15px] md:text-base text-espresso font-medium truncate">
                    {item.name}
                </span>
                {item.tag && (
                    <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-gold/15 text-bark border border-gold/20">
                        {item.tag}
                    </span>
                )}
            </div>
            <div className="flex-1 border-b border-dotted border-latte mx-3 relative top-[-3px]" />
            <span className="font-[family-name:var(--font-display)] text-[15px] md:text-base font-semibold text-coffee shrink-0">
                {item.price}
            </span>
        </div>
    );
}

/* ─── Main Menu Component ─── */
export function Menu() {
    const [activeTab, setActiveTab] = useState("coffee");
    const activeCategory = menuData.find((c) => c.id === activeTab)!;

    return (
        <section id="menu" className="section-padding bg-warm-white">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bark tracking-[0.25em] uppercase text-xs font-semibold">
                        Our Menu
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-coffee mt-3 leading-tight">
                        Freshly Made,{" "}
                        <span className="italic font-normal text-bark">Daily.</span>
                    </h2>
                    <p className="text-coffee-light/70 mt-4 text-base max-w-md mx-auto leading-relaxed">
                        From artisanal bakes to hearty meals — something for every craving.
                    </p>
                </div>

                {/* Tab Navigation — horizontal scroll on mobile */}
                <div className="mb-8 relative">
                    <div className="flex overflow-x-auto gap-2 pb-2 hide-scrollbar px-1">
                        {menuData.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`shrink-0 flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                    activeTab === cat.id
                                        ? "bg-coffee text-cream border-coffee shadow-md"
                                        : "bg-cream border-latte/60 text-coffee-light hover:border-bark/40 hover:text-coffee"
                                }`}
                            >
                                <span className="text-base">{cat.icon}</span>
                                <span>{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Menu Items */}
                <div className="bg-cream rounded-2xl border border-latte/40 p-5 md:p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-latte/40">
                        <span className="text-2xl">{activeCategory.icon}</span>
                        <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-coffee">
                            {activeCategory.label}
                        </h3>
                        <span className="ml-auto text-bark/50 text-sm font-medium">
                            {activeCategory.items.length} items
                        </span>
                    </div>

                    <div className="divide-y divide-latte/30">
                        {activeCategory.items.map((item) => (
                            <MenuItemRow key={item.name} item={item} />
                        ))}
                    </div>
                </div>

                {/* Add-on note */}
                <p className="text-center text-bark/50 text-xs mt-6">
                    Add-ons available · Prices inclusive of taxes · Menu items subject to availability
                </p>
            </div>
        </section>
    );
}