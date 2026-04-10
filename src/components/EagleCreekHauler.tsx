import React, { useState, useEffect, useRef, type ReactNode } from "react";

interface CarryMode {
    label: string;
    icon: ReactNode;
    desc: string;
}

interface Review {
    name: string;
    location: string;
    text: string;
    rating: number;
}

interface Destination {
    place: string;
    temp: string;
    terrain: string;
}

interface Feature {
    number: string;
    title: string;
    desc: string;
    detail: string;
}

const colors = ["Charcoal", "Glacier Blue", "Duck Green", "Iron Orange"] as const
type ColorName = typeof colors[number]

const C = {
    bg: "#F7F0D4",
    bgDeep: "#EDE4B5",
    bgCard: "#F2ECC5",
    green: "#2C4A2E",
    greenMid: "#3D6B40",
    greenLight: "#5A8A5D",
    greenMuted: "#8A9A6A",
    amber: "#C8922A",
    amberLight: "#D4A73A",
    textMuted: "#7A8A5A",
    border: "#D6D0A8",
    darkBg: "#1E3220",
    darkBgMid: "#2A4A2D",
};

const EagleCreekLogo = () => (
    <svg viewBox="0 0 180 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5">
        <text x="0" y="18" fontFamily="'Courier New', monospace" fontWeight="700" fontSize="14" fill="currentColor" letterSpacing="3">
            EAGLE CREEK
        </text>
    </svg>
);

const StarIcon = ({ filled = true }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
);

const ChevronDown = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9" />
    </svg>
);

const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8922A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const DuffelIcon = () => (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="10" y="20" width="100" height="45" rx="12" fill="#3D6B40" stroke="#5A8A5D" strokeWidth="1.5" />
        <rect x="15" y="25" width="90" height="35" rx="8" fill="#4A7D4D" stroke="#5A8A5D" strokeWidth="0.5" />
        <path d="M35 20 C35 12 45 8 60 8 C75 8 85 12 85 20" stroke="#5A8A5D" strokeWidth="2" fill="none" />
        <rect x="42" y="30" width="36" height="4" rx="2" fill="#C8922A" opacity="0.8" />
        <circle cx="25" cy="42" r="3" fill="#5A8A5D" />
        <circle cx="95" cy="42" r="3" fill="#5A8A5D" />
        <line x1="10" y1="42" x2="4" y2="42" stroke="#5A8A5D" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="110" y1="42" x2="116" y2="42" stroke="#5A8A5D" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const BackpackIcon = () => (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="30" y="10" width="60" height="60" rx="8" fill="#3D6B40" stroke="#5A8A5D" strokeWidth="1.5" />
        <rect x="35" y="15" width="50" height="50" rx="5" fill="#4A7D4D" stroke="#5A8A5D" strokeWidth="0.5" />
        <path d="M45 10 C45 4 52 1 60 1 C68 1 75 4 75 10" stroke="#5A8A5D" strokeWidth="2" fill="none" />
        <path d="M30 25 C24 28 22 35 22 42 C22 49 24 56 30 59" stroke="#C8922A" strokeWidth="2" fill="none" opacity="0.8" />
        <path d="M90 25 C96 28 98 35 98 42 C98 49 96 56 90 59" stroke="#C8922A" strokeWidth="2" fill="none" opacity="0.8" />
        <rect x="48" y="22" width="24" height="14" rx="3" fill="#5A8A5D" opacity="0.6" />
    </svg>
);

const CompressedIcon = () => (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="35" y="25" width="50" height="30" rx="8" fill="#3D6B40" stroke="#5A8A5D" strokeWidth="1.5" />
        <rect x="40" y="29" width="40" height="22" rx="5" fill="#4A7D4D" stroke="#5A8A5D" strokeWidth="0.5" />
        <path d="M30 40 L38 34" stroke="#C8922A" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <path d="M30 40 L38 46" stroke="#C8922A" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <path d="M90 40 L82 34" stroke="#C8922A" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <path d="M90 40 L82 46" stroke="#C8922A" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <rect x="50" y="33" width="20" height="3" rx="1.5" fill="#C8922A" opacity="0.7" />
    </svg>
);

const ArrowLeft = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
    </svg>
);

const ArrowRight = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 6 15 12 9 18" />
    </svg>
);

function useInView(): [React.RefObject<HTMLDivElement | null>, boolean] {
    const ref = useRef(null);
    const [isInView, setIsInView] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.15 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);
    return [ref, isInView];
}

interface FadeInSectionProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

function FadeInSection({ children, delay = 0, className = "" }: FadeInSectionProps) {
    const [ref, isInView] = useInView();
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
            }}
        >
            {children}
        </div>
    );
}

interface ColorSwatchProps {
    name: ColorName;
    active: boolean;
    onClick: () => void;
}

function ColorSwatch({ name, active, onClick }: ColorSwatchProps) {
    const colorMap = {
        Charcoal: "#4a4a4a",
        "Glacier Blue": "#7BA7BC",
        "Duck Green": "#5A7A5A",
        "Iron Orange": "#D4844A",
    };
    return (
        <button onClick={onClick} className="flex flex-col items-center gap-1.5 group" aria-label={`Select ${name}`}>
            <div
                className="w-8 h-8 rounded-full transition-all duration-300"
                style={{
                    backgroundColor: colorMap[name],
                    boxShadow: active ? `0 0 0 2px #F7F0D4, 0 0 0 4px ${colorMap[name]}` : "none",
                    transform: active ? "scale(1.1)" : "scale(1)",
                }}
            />
            <span className="text-[10px] tracking-wider uppercase transition-colors duration-300" style={{ color: active ? "#2C4A2E" : "#A0A080", fontFamily: "'Outfit', sans-serif" }}>
                {name}
            </span>
        </button>
    );
}

interface AccordionProps {
    title: string;
    children: ReactNode;
    defaultOpen?: boolean;
}

function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="border-b" style={{ borderColor: "#D6D0A8" }}>
            <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-4 text-left">
                <span className="text-sm tracking-wider uppercase" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, color: "#2C4A2E" }}>
                    {title}
                </span>
                <span className="transition-transform duration-300" style={{ transform: open ? "rotate(180deg)" : "rotate(0)", color: "#2C4A2E" }}>
                    <ChevronDown />
                </span>
            </button>
            <div
                className="overflow-hidden transition-all duration-500 ease-out"
                style={{ maxHeight: open ? + "300px" : "0", opacity: open ? 1 : 0 }}
            >
                <div className="pb-5 text-[13px] leading-relaxed" style={{ color: "#5A7A5A", fontFamily: "'DM Sans', sans-serif" }}>
                    {children}
                </div>
            </div>
        </div>
    );
}

function ReviewCard({ name, location, text, rating = 5 }: Review) {
    return (
        <div
            className="shrink-0 snap-start rounded-2xl p-5"
            style={{
                backgroundColor: "#EDE4B5",
                border: "1px solid #D6D0A8",
                width: "calc(min(375px, 100vw) - 48px)",
                minWidth: "calc(min(375px, 100vw) - 48px)",
            }}
        >
            <div className="flex items-center justify-between mb-3">
                <div className="flex gap-0.5" style={{ color: "#C8922A" }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} filled={i < rating} />
                    ))}
                </div>
                <span className="text-[10px] tracking-wider uppercase" style={{ color: C.greenMuted, fontFamily: "'Outfit', sans-serif" }}>
                    {rating}.0
                </span>
            </div>
            <p className="text-[13px] leading-relaxed mb-4" style={{ color: "#3D6B40", fontFamily: "'DM Sans', sans-serif" }}>
                &ldquo;{text}&rdquo;
            </p>
            <div className="flex items-center gap-3">
                <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: C.green }}
                >
                    <span className="text-[11px] font-bold" style={{ color: C.bg, fontFamily: "'Outfit', sans-serif" }}>
                        {name.charAt(0)}
                    </span>
                </div>
                <div>
                    <p className="text-xs font-semibold" style={{ color: "#2C4A2E", fontFamily: "'Outfit', sans-serif" }}>{name}</p>
                    <p className="text-[11px]" style={{ color: "#8A9A6A", fontFamily: "'DM Sans', sans-serif" }}>{location}</p>
                </div>
            </div>
        </div>
    );
}

interface ReviewCarouselProps {
    reviews: Review[]
}

function ReviewsCarousel({ reviews }: ReviewCarouselProps) {
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const [activeIndex, setActiveIndex] = useState<number>(0);

    const scrollToIndex = (index: number): void => {
        const clamped = Math.max(0, Math.min(index, reviews.length - 1));
        setActiveIndex(clamped);
        if (scrollRef.current) {
            const card = scrollRef.current.children[0]?.children[clamped] as HTMLElement | undefined;
            if (card) {
                scrollRef.current.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
            }
        }
    };

    const handleScroll = (): void => {
        if (!scrollRef.current) return;
        const container = scrollRef.current;
        const scrollLeft = container.scrollLeft;
        const cardWidth = container.scrollWidth / reviews.length;
        const newIndex = Math.round(scrollLeft / cardWidth);
        if (newIndex !== activeIndex && newIndex >= 0 && newIndex < reviews.length) {
            setActiveIndex(newIndex);
        }
    };

    return (
        <section className="py-14" style={{ backgroundColor: C.bg }}>
            <FadeInSection>
                <div className="px-6 mb-2">
                    <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, fontWeight: 600 }}>From The Field</p>
                    <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 28, lineHeight: 1.15, fontWeight: 700, color: C.green }}>
                        Stories from<br />real travelers.
                    </h2>
                </div>

                <div className="px-6 flex items-center justify-between mb-5 mt-5">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => scrollToIndex(activeIndex - 1)}
                            disabled={activeIndex === 0}
                            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                            style={{
                                backgroundColor: activeIndex === 0 ? "transparent" : C.green,
                                color: activeIndex === 0 ? C.border : C.bg,
                                border: `1.5px solid ${activeIndex === 0 ? C.border : C.green}`,
                                opacity: activeIndex === 0 ? 0.4 : 1,
                                cursor: activeIndex === 0 ? "default" : "pointer",
                            }}
                            aria-label="Previous review"
                        >
                            <ArrowLeft />
                        </button>
                        <button
                            onClick={() => scrollToIndex(activeIndex + 1)}
                            disabled={activeIndex === reviews.length - 1}
                            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                            style={{
                                backgroundColor: activeIndex === reviews.length - 1 ? "transparent" : C.green,
                                color: activeIndex === reviews.length - 1 ? C.border : C.bg,
                                border: `1.5px solid ${activeIndex === reviews.length - 1 ? C.border : C.green}`,
                                opacity: activeIndex === reviews.length - 1 ? 0.4 : 1,
                                cursor: activeIndex === reviews.length - 1 ? "default" : "pointer",
                            }}
                            aria-label="Next review"
                        >
                            <ArrowRight />
                        </button>
                    </div>
                    <span className="text-[11px] tracking-wider" style={{ color: C.greenMuted, fontFamily: "'Outfit', sans-serif" }}>
                        {activeIndex + 1} / {reviews.length}
                    </span>
                </div>
            </FadeInSection>

            <div
                ref={scrollRef}
                className="overflow-x-auto scroll-snap-x pb-2"
                style={{ scrollbarWidth: "none", paddingLeft: 24, paddingRight: 24 }}
                onScroll={handleScroll}
            >
                <div className="flex gap-4">
                    {reviews.map((review) => (
                        <ReviewCard key={review.name} {...review} />
                    ))}
                </div>
            </div>

            <div className="flex justify-center gap-2 mt-5">
                {reviews.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => scrollToIndex(i)}
                        className="rounded-full transition-all duration-300"
                        style={{
                            width: activeIndex === i ? 20 : 6,
                            height: 6,
                            backgroundColor: activeIndex === i ? C.amber : C.border,
                        }}
                        aria-label={`Go to review ${i + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default function EagleCreekCargoHauler() {
    const [selectedColor, setSelectedColor] = useState("Charcoal");
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [addedToBag, setAddedToBag] = useState(false);
    const [activeMode, setActiveMode] = useState(0);

    useEffect(() => { setTimeout(() => setHeroLoaded(true), 200); }, []);

    const handleAddToBag = () => {
        setAddedToBag(true);
        setTimeout(() => setAddedToBag(false), 2400);
    };

    const features: Feature[] = [
        { number: "01", title: "Relentlessly Durable", desc: "800D nylon dobby and 1680D ballistic poly with a TPU-coated face. Water-resistant through storms and spills. Reinforced at every stress point.", detail: "No Matter What® Lifetime Warranty" },
        { number: "02", title: "Intelligently Spacious", desc: "U-shaped opening reveals the full 40L interior. Detachable mesh divider, zippered end pockets, and internal organization that works with Eagle Creek's Pack-It® system.", detail: "Fits a full week of travel" },
        { number: "03", title: "Endlessly Modular", desc: "Three carry modes in one bag. Grab handles for quick transfers, tuck-away backpack straps for long hauls, and compression straps that shrink the load. Packs into its own end pocket.", detail: "Carry-on compliant on every airline" },
        { number: "04", title: "Sustainably Made", desc: "Recycled fabrics that reduce environmental impact without compromising the durability that Cargo Hauler devotees expect. Because the best trips leave no trace.", detail: "200D recycled polyester construction" },
    ]

    const modes: CarryMode[] = [
        { label: "Duffel", icon: <DuffelIcon />, desc: "Grab-and-go with padded top haul handles and side grips for quick transfers between buses, trains, and planes." },
        { label: "Backpack", icon: <BackpackIcon />, desc: "Tuck-away straps convert to a full backpack in seconds — hands-free for trails, cobblestones, and crowded markets." },
        { label: "Compressed", icon: <CompressedIcon />, desc: "Stuffs into its own end pocket for zero-footprint storage. Toss it in a closet or inside another bag until the next trip." },
    ];

    const reviews: Review[] = [
        { name: "Marcus T.", location: "Patagonia, Chile", text: "Survived 3 weeks on the Appalachian Trail. Strapped it to the roof of a truck, dragged it through river crossings. Looks barely used.", rating: 5 },
        { name: "Priya K.", location: "Kyoto, Japan", text: "Perfect carry-on. Walked 12 miles through Kyoto with it as a backpack, then threw it in the overhead bin. Incredibly versatile.", rating: 5 },
        { name: "James L.", location: "Iceland Ring Road", text: "Bought this for a 2-week Iceland road trip. Rain, mud, volcanic ash — the water resistance is no joke. Already planning trip two.", rating: 5 },
        { name: "Sophie R.", location: "Swiss Alps", text: "As a photographer, I need gear that keeps up. This bag does. The compression straps keep my equipment locked down on rough trails.", rating: 4 },
    ];

    const destinations: Destination[] = [
        { place: "Himalayas", temp: "-12°C", terrain: "Alpine" },
        { place: "Sahara", temp: "48°C", terrain: "Desert" },
        { place: "Patagonia", temp: "2°C", terrain: "Glacier" },
        { place: "Southeast Asia", temp: "35°C", terrain: "Tropical" },
    ]

    return (
        <>
            <style>{`
        ::-webkit-scrollbar { display: none; }
        html { scroll-behavior: smooth; }
        
        @keyframes grainAnim {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          30% { transform: translate(3%, -15%); }
          50% { transform: translate(-8%, 5%); }
          70% { transform: translate(8%, 10%); }
          90% { transform: translate(-3%, 8%); }
        }
        
        .grain::after {
          content: "";
          position: fixed;
          top: -50%; left: -50%; right: -50%; bottom: -50%;
          width: 200%; height: 200%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          opacity: 0.02;
          pointer-events: none;
          z-index: 9999;
          animation: grainAnim 8s steps(10) infinite;
        }

        .hero-gradient {
          background: linear-gradient(180deg, ${C.darkBg} 0%, ${C.darkBgMid} 50%, ${C.darkBg} 100%);
        }

        .cta-btn {
          background: ${C.green};
          position: relative;
          overflow: hidden;
        }
        .cta-btn::after {
          content: "";
          position: absolute;
          top: 0; left: -100%; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
          transition: left 0.5s;
        }
        .cta-btn:hover::after, .cta-btn:active::after { left: 100%; }
        .cta-btn-success { background: ${C.amber} !important; }

        .feature-card {
          background: rgba(237, 228, 181, 0.4);
          backdrop-filter: blur(10px);
        }

        .scroll-snap-x {
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
        }
        
        .mode-card { transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>

            <div className="grain" style={{ maxWidth: 375, margin: "0 auto", backgroundColor: C.bg, minHeight: "100vh", position: "relative", overflow: "hidden" }}>

                <header
                    className="fixed top-0 left-1/2 z-50 flex items-center justify-between px-5 py-3"
                    style={{
                        transform: "translateX(-50%)",
                        width: "100%",
                        maxWidth: 375,
                        backgroundColor: "rgba(247, 240, 212, 0.88)",
                        backdropFilter: "blur(20px)",
                        borderBottom: `1px solid ${C.border}`,
                    }}
                >
                    <div style={{ color: C.green }}><EagleCreekLogo /></div>
                    <div className="flex items-center gap-4">
                        <button className="text-[11px] tracking-widest uppercase" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, color: C.green }}>Shop</button>
                        <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: C.green }}>
                            <span className="text-[10px] font-bold" style={{ color: C.bg }}>0</span>
                        </div>
                    </div>
                </header>

                <section className="hero-gradient relative" style={{ paddingTop: 64 }}>
                    <div className="px-6 pt-12 pb-6 text-center">
                        <div style={{
                            opacity: heroLoaded ? 1 : 0,
                            transform: heroLoaded ? "translateY(0)" : "translateY(20px)",
                            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
                        }}>
                            <span
                                className="inline-block text-[10px] tracking-[0.3em] uppercase mb-4 px-3 py-1.5 rounded-full"
                                style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, border: `1px solid rgba(200,146,42,0.3)`, fontWeight: 500 }}
                            >
                                Cargo Hauler Collection
                            </span>
                        </div>
                        <h1 style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: 44,
                            lineHeight: 1.0,
                            fontWeight: 800,
                            color: C.bg,
                            letterSpacing: "-0.03em",
                            opacity: heroLoaded ? 1 : 0,
                            transform: heroLoaded ? "translateY(0)" : "translateY(30px)",
                            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
                        }}>
                            One Bag.<br />
                            <span style={{ color: C.amber }}>Every Road.</span>
                        </h1>
                        <p className="mt-4 text-sm leading-relaxed mx-auto" style={{
                            fontFamily: "'DM Sans', sans-serif",
                            color: "rgba(247,240,212,0.55)",
                            maxWidth: 280,
                            fontWeight: 300,
                            opacity: heroLoaded ? 1 : 0,
                            transform: heroLoaded ? "translateY(0)" : "translateY(20px)",
                            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.5s",
                        }}>
                            The 40L duffel that converts, compresses, and conquers — from overhead bins to mountain passes.
                        </p>
                    </div>

                    <div
                        className="relative mx-6 rounded-2xl overflow-hidden"
                        style={{
                            height: 340,
                            opacity: heroLoaded ? 1 : 0,
                            transform: heroLoaded ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
                            transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s",
                        }}
                    >
                        <img
                            src="/hero.png"
                            alt="Eagle Creek Cargo Hauler in action — hiker with backpack overlooking a forested valley"
                            className="w-full h-full object-cover rounded-2xl"
                            style={{ filter: "brightness(0.92) contrast(1.05)" }}
                        />
                        <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(to top, rgba(30,50,32,0.85) 0%, rgba(30,50,32,0.2) 35%, transparent 60%)" }} />

                        <div className="absolute bottom-0 left-0 right-0 px-5 py-3 flex justify-between">
                            <div className="text-center">
                                <p className="text-[10px] tracking-wider uppercase" style={{ color: "rgba(247,240,212,0.45)", fontFamily: "'Outfit', sans-serif" }}>Weight</p>
                                <p className="text-xs font-semibold" style={{ color: C.bg, fontFamily: "'Outfit', sans-serif" }}>1.5 lbs</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] tracking-wider uppercase" style={{ color: "rgba(247,240,212,0.45)", fontFamily: "'Outfit', sans-serif" }}>Dimensions</p>
                                <p className="text-xs font-semibold" style={{ color: C.bg, fontFamily: "'Outfit', sans-serif" }}>22×12.5×9"</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] tracking-wider uppercase" style={{ color: "rgba(247,240,212,0.45)", fontFamily: "'Outfit', sans-serif" }}>Material</p>
                                <p className="text-xs font-semibold" style={{ color: C.bg, fontFamily: "'Outfit', sans-serif" }}>Recycled TPU</p>
                            </div>
                        </div>
                    </div>

                    <div className="px-6 py-8 flex items-end justify-between">
                        <div>
                            <p className="text-[11px] tracking-wider uppercase mb-1" style={{ color: "rgba(247,240,212,0.4)", fontFamily: "'Outfit', sans-serif" }}>
                                Cargo Hauler 40L Duffel
                            </p>
                            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 32, fontWeight: 700, color: C.bg }}>$149</p>
                        </div>
                        <div className="flex gap-0.5 items-center" style={{ color: C.amber }}>
                            {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} filled />)}
                            <span className="ml-1.5 text-[11px]" style={{ color: "rgba(247,240,212,0.5)", fontFamily: "'DM Sans', sans-serif" }}>4.8</span>
                        </div>
                    </div>
                </section>

                <section className="px-6 py-14" style={{ backgroundColor: C.bg }}>
                    <FadeInSection>
                        <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, fontWeight: 600 }}>
                            Why This Bag
                        </p>
                        <h2 style={{
                            fontFamily: "'Outfit', sans-serif", fontSize: 28, lineHeight: 1.15, fontWeight: 700, color: C.green, letterSpacing: "-0.01em",
                        }}>
                            Built for the trip<br />you haven't planned yet.
                        </h2>
                        <p className="mt-4 text-[13.5px] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: C.textMuted, fontWeight: 300 }}>
                            Most bags ask you to choose: durability or portability. Structure or flexibility. The Cargo Hauler 40L refuses the trade-off. It's the bag that adapts — from the overhead bin to the Himalayas, and everything in between.
                        </p>
                    </FadeInSection>
                </section>

                <section className="px-6 pb-14" style={{ backgroundColor: C.bg }}>
                    {features.map((feat, i) => (
                        <FadeInSection key={i} delay={i * 0.08}>
                            <div className="feature-card rounded-2xl p-5 mb-3" style={{ border: `1px solid ${C.border}` }}>
                                <div className="flex items-start gap-4">
                                    <span className="text-[11px] mt-0.5" style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, fontWeight: 600 }}>{feat.number}</span>
                                    <div className="flex-1">
                                        <h3 className="text-[15px] mb-2" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, color: C.green }}>{feat.title}</h3>
                                        <p className="text-[12.5px] leading-relaxed mb-3" style={{ fontFamily: "'DM Sans', sans-serif", color: C.greenMuted, fontWeight: 300 }}>{feat.desc}</p>
                                        <div className="flex items-center gap-2">
                                            <CheckIcon />
                                            <span className="text-[11px]" style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, fontWeight: 500 }}>{feat.detail}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeInSection>
                    ))}
                </section>

                <section className="py-14" style={{ backgroundColor: C.darkBg }}>
                    <FadeInSection>
                        <div className="px-6 mb-8">
                            <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, fontWeight: 600 }}>Versatility</p>
                            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 28, lineHeight: 1.15, fontWeight: 700, color: C.bg }}>Three bags in one.</h2>
                        </div>
                    </FadeInSection>

                    <div className="px-6 flex gap-3 mb-6">
                        {modes.map((mode, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveMode(i)}
                                className="mode-card flex-1 rounded-xl p-3 text-center"
                                style={{
                                    backgroundColor: activeMode === i ? C.amber : "rgba(247,240,212,0.06)",
                                    border: `1px solid ${activeMode === i ? C.amber : "rgba(247,240,212,0.1)"}`,
                                }}
                            >
                                <div className="w-12 h-8 mx-auto mb-2" style={{ opacity: activeMode === i ? 1 : 0.5, filter: activeMode === i ? "brightness(2.5) saturate(0)" : "none" }}>
                                    {mode.icon}
                                </div>
                                <span className="text-[10px] tracking-wider uppercase" style={{ fontFamily: "'Outfit', sans-serif", color: activeMode === i ? "#fff" : "rgba(247,240,212,0.5)", fontWeight: 600 }}>
                                    {mode.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="px-6">
                        <p className="text-[13px] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(247,240,212,0.55)", fontWeight: 300 }}>
                            {modes[activeMode].desc}
                        </p>
                    </div>
                </section>

                <section className="py-14 px-6" style={{ backgroundColor: C.bg }}>
                    <FadeInSection>
                        <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, fontWeight: 600 }}>Go Anywhere</p>
                        <h2 className="mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: 28, lineHeight: 1.15, fontWeight: 700, color: C.green }}>Tested in the wild.</h2>
                    </FadeInSection>

                    <div className="grid grid-cols-2 gap-3">
                        {destinations.map((dest, i) => (
                            <FadeInSection key={i} delay={i * 0.1}>
                                <div className="rounded-xl p-4 relative overflow-hidden" style={{ backgroundColor: C.darkBg, height: 120 }}>
                                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" opacity="0.06">
                                        {Array.from({ length: 6 }).map((_, j) => (
                                            <ellipse key={j} cx="50" cy="50" rx={15 + j * 8} ry={10 + j * 6} fill="none" stroke={C.bg} strokeWidth="0.5" />
                                        ))}
                                    </svg>
                                    <div className="relative z-10 h-full flex flex-col justify-between">
                                        <p className="text-[10px] tracking-wider uppercase" style={{ color: C.amber, fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}>{dest.terrain}</p>
                                        <div>
                                            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 600, color: C.bg }}>{dest.place}</p>
                                            <p className="text-[11px] mt-0.5" style={{ color: "rgba(247,240,212,0.4)", fontFamily: "'DM Sans', sans-serif" }}>{dest.temp}</p>
                                        </div>
                                    </div>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </section>

                <ReviewsCarousel reviews={reviews} />

                <section className="px-6 py-14" style={{ backgroundColor: C.bg, borderTop: `1px solid ${C.border}` }}>
                    <FadeInSection>
                        <p className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: C.amber, fontWeight: 600 }}>Details</p>
                        <h2 className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: 28, lineHeight: 1.15, fontWeight: 700, color: C.green }}>The fine print.</h2>
                    </FadeInSection>

                    <div>
                        <Accordion title="Specifications" defaultOpen>
                            <div className="space-y-2.5">
                                {[
                                    ["Capacity", "40 Liters"],
                                    ["Weight", "1 lb 8 oz (0.68 kg)"],
                                    ["Dimensions", '22 × 12.5 × 9 in'],
                                    ["Material", "800D Nylon / 1680D Ballistic Poly / 200D Recycled Poly"],
                                    ["Water Resistance", "TPU-coated, DWR finish"],
                                    ["Carry-On", "Compliant (all major airlines)"],
                                ].map(([key, val]) => (
                                    <div key={key} className="flex justify-between items-baseline">
                                        <span className="text-[12px]" style={{ color: C.greenMuted }}>{key}</span>
                                        <span className="text-[12px] font-medium text-right" style={{ color: C.green }}>{val}</span>
                                    </div>
                                ))}
                            </div>
                        </Accordion>
                        <Accordion title="Features">
                            <ul className="space-y-2">
                                {[
                                    "U-shaped top lid with reflective finger-loop zipper pulls",
                                    "Tuck-away backpack straps for hands-free carry",
                                    "Heavy-duty daisy chain lash points for roof rack mounting",
                                    "Compression straps to compact contents",
                                    "Detachable interior mesh divider",
                                    "Lockable zippers with central lock point",
                                    "Storm flap protects zippers from rain",
                                    "Packs into end pocket for compact storage",
                                    "Compatible with Pack-It® packing cube system",
                                ].map((feat, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="mt-1 shrink-0"><CheckIcon /></span>
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </Accordion>
                        <Accordion title="Warranty">
                            <p>Every Cargo Hauler is backed by Eagle Creek's <strong style={{ color: C.green }}>No Matter What® Warranty</strong> — a lifetime guarantee against defects in materials and workmanship. If your bag breaks, they'll repair or replace it. No receipts. No hassle.</p>
                        </Accordion>
                        <Accordion title="Shipping & Returns">
                            <p>Free standard shipping on orders over $99. Easy 60-day returns — unused and in original packaging. Exchanges available for size and color.</p>
                        </Accordion>
                    </div>
                </section>

                <section className="px-6 py-14" style={{ backgroundColor: C.bgDeep }}>
                    <FadeInSection>
                        <div className="text-center mb-8">
                            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 32, lineHeight: 1.1, fontWeight: 700, color: C.green, marginBottom: 6 }}>
                                Make it yours.
                            </h2>
                            <p className="text-[13px]" style={{ fontFamily: "'DM Sans', sans-serif", color: C.greenMuted, fontWeight: 300 }}>Choose your color. Start your story.</p>
                        </div>
                    </FadeInSection>

                    <div className="flex justify-center gap-6 mb-10">
                        {colors.map((c) => (
                            <ColorSwatch key={c} name={c} active={selectedColor === c} onClick={() => setSelectedColor(c)} />
                        ))}
                    </div>

                    <div className="rounded-2xl p-5 mb-6" style={{ backgroundColor: C.bg, border: `1px solid ${C.border}` }}>
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-[11px] tracking-wider uppercase mb-0.5" style={{ color: C.greenMuted, fontFamily: "'Outfit', sans-serif" }}>Cargo Hauler 40L</p>
                                <p className="text-[11px]" style={{ color: C.amber, fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}>{selectedColor}</p>
                            </div>
                            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 28, fontWeight: 700, color: C.green }}>$149</p>
                        </div>

                        <button
                            onClick={handleAddToBag}
                            className={`cta-btn w-full py-4 rounded-xl text-center transition-all duration-500 ${addedToBag ? "cta-btn-success" : ""}`}
                            style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 600, color: C.bg, letterSpacing: "0.1em", textTransform: "uppercase" }}
                        >
                            {addedToBag ? "✓  Added to Bag" : "Add to Bag"}
                        </button>

                        <div className="flex items-center justify-center gap-4 mt-4">
                            <span className="text-[10px]" style={{ color: C.greenMuted, fontFamily: "'DM Sans', sans-serif" }}>Free shipping</span>
                            <span style={{ color: C.border }}>·</span>
                            <span className="text-[10px]" style={{ color: C.greenMuted, fontFamily: "'DM Sans', sans-serif" }}>60-day returns</span>
                            <span style={{ color: C.border }}>·</span>
                            <span className="text-[10px]" style={{ color: C.greenMuted, fontFamily: "'DM Sans', sans-serif" }}>Lifetime warranty</span>
                        </div>
                    </div>
                </section>

                <footer className="px-6 py-10" style={{ backgroundColor: C.darkBg }}>
                    <div className="text-center mb-6" style={{ color: C.bg }}><EagleCreekLogo /></div>
                    <p className="text-center text-[11px] leading-relaxed mb-6" style={{ color: "rgba(247,240,212,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
                        Since 1975. Handcrafted origins.<br />Global adventures. Sustainable futures.
                    </p>
                    <div className="flex justify-center gap-8 mb-8">
                        {["About", "Shop", "Warranty", "Contact"].map((link) => (
                            <button key={link} className="text-[10px] tracking-wider uppercase" style={{ color: "rgba(247,240,212,0.5)", fontFamily: "'Outfit', sans-serif" }}>{link}</button>
                        ))}
                    </div>
                    <div className="border-t pt-6" style={{ borderColor: "rgba(247,240,212,0.08)" }}>
                        <p className="text-center text-[10px]" style={{ color: "rgba(247,240,212,0.25)", fontFamily: "'DM Sans', sans-serif" }}>© 2026 Eagle Creek. All rights reserved.</p>
                    </div>
                </footer>

            </div>
        </>
    );
}