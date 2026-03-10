import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  Award,
  BedDouble,
  Building2,
  Car,
  CheckCircle2,
  Dumbbell,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Phone,
  Sparkles,
  Star,
  Users,
  Utensils,
  Waves,
  Wifi,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// ---- Types ----
interface BookingForm {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  message: string;
}

// ---- Data ----
const rooms = [
  {
    id: "standard",
    name: "Standard Room",
    image: "/assets/generated/room-standard.dim_600x400.jpg",
    price: 120,
    guests: 2,
    size: 30,
    features: ["Air Conditioning", "Free WiFi", "Smart TV"],
    description:
      "A cozy, well-appointed room with all the essentials for a comfortable stay. Perfect for solo travelers or couples visiting the city.",
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    image: "/assets/generated/room-deluxe.dim_600x400.jpg",
    price: 220,
    guests: 2,
    size: 45,
    features: [
      "Air Conditioning",
      "Free WiFi",
      "Smart TV",
      "Mini Bar",
      "City View",
    ],
    description:
      "Elevated comfort with breathtaking city views. Indulge in premium furnishings, a stocked mini bar, and sweeping Manhattan skyline vistas.",
  },
  {
    id: "suite",
    name: "Executive Suite",
    image: "/assets/generated/room-suite.dim_600x400.jpg",
    price: 450,
    guests: 4,
    size: 80,
    features: [
      "Air Conditioning",
      "Free WiFi",
      "Smart TV",
      "Mini Bar",
      "City View",
      "Jacuzzi",
      "Living Area",
    ],
    description:
      "The pinnacle of luxury. Our signature suite features a private jacuzzi, expansive living area, butler service, and panoramic floor-to-ceiling views.",
  },
];

const amenities = [
  {
    icon: Waves,
    label: "Swimming Pool",
    desc: "Rooftop infinity pool with skyline views",
  },
  {
    icon: Sparkles,
    label: "Spa & Wellness",
    desc: "Full-service spa with 12 treatment rooms",
  },
  {
    icon: Utensils,
    label: "Fine Dining",
    desc: "Award-winning restaurant & rooftop bar",
  },
  {
    icon: Dumbbell,
    label: "Fitness Center",
    desc: "State-of-the-art 24/7 gym",
  },
  {
    icon: Wifi,
    label: "Free WiFi",
    desc: "High-speed fiber throughout the hotel",
  },
  {
    icon: Car,
    label: "Valet Parking",
    desc: "Complimentary valet for all guests",
  },
  {
    icon: Phone,
    label: "24/7 Room Service",
    desc: "Round-the-clock in-room dining",
  },
  {
    icon: Building2,
    label: "Conference Rooms",
    desc: "8 fully equipped meeting spaces",
  },
];

const testimonials = [
  {
    name: "Margaret Holloway",
    location: "London, UK",
    rating: 5,
    text: "ABC Hotel exceeded every expectation. The suite was immaculate, the staff were extraordinarily attentive, and the rooftop pool at sunset is an experience I'll never forget. Truly world-class hospitality.",
    initials: "MH",
  },
  {
    name: "James Whitfield",
    location: "Chicago, IL",
    rating: 5,
    text: "I've stayed at five-star hotels around the world, and ABC Hotel stands in a league of its own. The attention to detail — from the hand-pressed linens to the curated pillow menu — is simply unmatched.",
    initials: "JW",
  },
  {
    name: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
    text: "Our anniversary stay at the Executive Suite was pure magic. The staff had arranged rose petals, champagne, and a personalized welcome note. The city view from the jacuzzi is breathtaking. We'll be back every year.",
    initials: "PS",
  },
];

const stats = [
  { value: "150+", label: "Luxury Rooms" },
  { value: "5★", label: "Star Rating" },
  { value: "20+", label: "Years Experience" },
  { value: "10K+", label: "Happy Guests" },
];

// ---- Nav Component ----
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Rooms", id: "rooms" },
    { label: "Amenities", id: "amenities" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-navy shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center">
            <span className="text-navy font-display font-bold text-sm">A</span>
          </div>
          <span className="font-display text-xl font-bold text-white tracking-wide">
            ABC <span className="text-gold">Hotel</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              data-ocid={`nav.${link.id}.link`}
              onClick={() => scrollTo(link.id)}
              className="text-white/80 hover:text-gold transition-colors duration-200 text-sm font-medium tracking-wider uppercase"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="nav.book_now.primary_button"
            onClick={() => scrollTo("contact")}
            className="btn-gold text-sm tracking-wider uppercase"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy border-t border-white/10"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  data-ocid={`nav.mobile.${link.id}.link`}
                  onClick={() => scrollTo(link.id)}
                  className="text-white/80 hover:text-gold transition-colors text-left py-2 border-b border-white/10 uppercase text-sm tracking-wider"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                data-ocid="nav.mobile.book_now.primary_button"
                onClick={() => scrollTo("contact")}
                className="btn-gold text-sm tracking-wider uppercase mt-2"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ---- Hero ----
function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hotel-hero.dim_1400x800.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/80" />

      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-16 bg-gold" />
          <span className="text-gold text-sm font-medium tracking-widest uppercase">
            New York City
          </span>
          <div className="h-px w-16 bg-gold" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4"
        >
          ABC <span className="text-gold">Hotel</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/80 font-light tracking-wide mb-10 font-body"
        >
          Where Comfort Meets Luxury
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            type="button"
            data-ocid="hero.rooms.primary_button"
            onClick={() => scrollTo("rooms")}
            className="btn-gold text-sm tracking-widest uppercase"
          >
            Explore Rooms
          </button>
          <button
            type="button"
            data-ocid="hero.contact.secondary_button"
            onClick={() => scrollTo("contact")}
            className="btn-outline-white text-sm tracking-widest uppercase"
          >
            Book a Stay
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}

// ---- About ----
function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-gold" />
              <span className="text-gold text-sm font-medium tracking-widest uppercase">
                Our Story
              </span>
            </div>
            <h2 className="section-heading mb-6">
              A Legacy of <br />
              <span className="text-gold">Exceptional Hospitality</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6 font-body">
              Founded in 2005, ABC Hotel has stood as New York City's premier
              destination for discerning travelers seeking an unparalleled blend
              of timeless elegance and contemporary luxury.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 font-body">
              Nestled in the heart of Manhattan at 123 Luxury Avenue, our
              five-star property boasts 150 meticulously appointed rooms and
              suites, three signature dining venues, a world-class spa, and
              breathtaking city views from every angle. We have earned the
              Forbes Five-Star designation every year since 2009, and our
              commitment to personalized service remains the cornerstone of
              everything we do.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                <Award size={16} className="text-gold" />
                Forbes Five-Star Award
              </div>
              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                <Star size={16} className="text-gold" />
                AAA Five Diamond
              </div>
              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                <Heart size={16} className="text-gold" />
                Best Hotel NYC 2024
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                data-ocid={`about.stat.item.${i + 1}`}
                className="bg-cream rounded-sm p-8 text-center shadow-card hover:shadow-gold transition-shadow duration-300"
              >
                <div className="font-display text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---- Rooms ----
function Rooms() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="rooms" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-sm font-medium tracking-widest uppercase">
              Accommodations
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="section-heading mb-4">Our Rooms & Suites</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-lg">
            Each room is a sanctuary of refined taste, combining classic
            elegance with modern amenities to ensure your stay is nothing short
            of extraordinary.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              data-ocid={`rooms.item.${i + 1}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-white group overflow-hidden shadow-card hover:shadow-gold transition-all duration-500"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-navy text-white px-3 py-1 text-sm font-semibold">
                  ${room.price}
                  <span className="text-white/60 text-xs">/night</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-primary mb-2">
                  {room.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 font-body">
                  {room.description}
                </p>

                <div className="flex gap-4 text-sm text-muted-foreground mb-5 pb-5 border-b border-border">
                  <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-gold" />
                    {room.guests} Guests
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Maximize2 size={14} className="text-gold" />
                    {room.size} sqm
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BedDouble size={14} className="text-gold" />
                    King Bed
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {room.features.map((f) => (
                    <span
                      key={f}
                      className="text-xs bg-cream text-primary px-2 py-1 rounded-sm font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  data-ocid={`rooms.book.primary_button.${i + 1}`}
                  onClick={() => scrollTo("contact")}
                  className="w-full btn-gold text-sm tracking-wider uppercase text-center"
                >
                  Book This Room
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Amenities ----
function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-navy">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-sm font-medium tracking-widest uppercase">
              World-Class Facilities
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Hotel Amenities
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto font-body text-lg">
            Every detail has been thoughtfully curated to elevate your
            experience far beyond a mere stay.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                data-ocid={`amenities.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-navy-light border border-white/10 p-8 text-center group hover:border-gold/50 hover:bg-white/5 transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-4 border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors duration-300">
                  <Icon size={24} className="text-gold" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {item.label}
                </h3>
                <p className="text-white/50 text-sm font-body leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---- Testimonials ----
function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-sm font-medium tracking-widest uppercase">
              Guest Reviews
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="section-heading mb-4">What Our Guests Say</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              data-ocid={`testimonials.item.${i + 1}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-cream p-8 relative group hover:shadow-gold transition-shadow duration-300"
            >
              <div className="absolute top-6 right-6 text-gold/20 font-display text-7xl font-bold leading-none select-none">
                &ldquo;
              </div>
              <div className="flex gap-0.5 mb-4">
                <Star size={14} className="text-gold fill-gold" />
                <Star size={14} className="text-gold fill-gold" />
                <Star size={14} className="text-gold fill-gold" />
                <Star size={14} className="text-gold fill-gold" />
                <Star size={14} className="text-gold fill-gold" />
              </div>
              <p className="text-foreground/80 font-body leading-relaxed mb-6 text-sm italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-navy rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-primary text-sm">
                    {t.name}
                  </div>
                  <div className="text-muted-foreground text-xs">
                    {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Contact / Booking Form ----
function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState<BookingForm>({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    roomType: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field: keyof BookingForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setSubmitting(true);
    setError("");
    try {
      await actor.submitInquiry(
        form.name,
        form.email,
        form.phone,
        form.checkIn,
        form.checkOut,
        form.roomType,
        form.message,
      );
      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-sm font-medium tracking-widest uppercase">
              Reserve Your Stay
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="section-heading mb-4">Book Your Room</h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-body text-lg">
            Complete the form below and our concierge team will confirm your
            reservation within 2 hours.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                data-ocid="contact.success_state"
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white p-16 text-center shadow-card"
              >
                <div className="w-16 h-16 bg-gold/10 border border-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} className="text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold text-primary mb-3">
                  Reservation Request Received
                </h3>
                <p className="text-muted-foreground font-body max-w-sm mx-auto mb-8">
                  Thank you, {form.name}! Our concierge team will reach out to{" "}
                  {form.email} within 2 hours to confirm your stay.
                </p>
                <button
                  type="button"
                  data-ocid="contact.new_booking.secondary_button"
                  onClick={() => {
                    setSuccess(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      checkIn: "",
                      checkOut: "",
                      roomType: "",
                      message: "",
                    });
                  }}
                  className="btn-gold text-sm tracking-wider uppercase"
                >
                  Make Another Booking
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="bg-white p-8 md:p-12 shadow-card"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-xs uppercase tracking-widest text-muted-foreground font-medium"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      data-ocid="contact.name.input"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="John Smith"
                      required
                      className="rounded-sm border-border focus:border-gold focus:ring-gold"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-xs uppercase tracking-widest text-muted-foreground font-medium"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      data-ocid="contact.email.input"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="john@example.com"
                      required
                      className="rounded-sm border-border"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="text-xs uppercase tracking-widest text-muted-foreground font-medium"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      data-ocid="contact.phone.input"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="+1 (800) 000-0000"
                      className="rounded-sm border-border"
                    />
                  </div>

                  {/* Room type */}
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                      Room Type *
                    </Label>
                    <Select
                      value={form.roomType}
                      onValueChange={(v) => handleChange("roomType", v)}
                      required
                    >
                      <SelectTrigger
                        data-ocid="contact.room_type.select"
                        className="rounded-sm border-border"
                      >
                        <SelectValue placeholder="Select a room" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">
                          Standard Room — $120/night
                        </SelectItem>
                        <SelectItem value="deluxe">
                          Deluxe Room — $220/night
                        </SelectItem>
                        <SelectItem value="suite">
                          Executive Suite — $450/night
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Check-in */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="checkIn"
                      className="text-xs uppercase tracking-widest text-muted-foreground font-medium"
                    >
                      Check-In Date *
                    </Label>
                    <Input
                      id="checkIn"
                      type="date"
                      data-ocid="contact.checkin.input"
                      value={form.checkIn}
                      onChange={(e) => handleChange("checkIn", e.target.value)}
                      required
                      className="rounded-sm border-border"
                    />
                  </div>

                  {/* Check-out */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="checkOut"
                      className="text-xs uppercase tracking-widest text-muted-foreground font-medium"
                    >
                      Check-Out Date *
                    </Label>
                    <Input
                      id="checkOut"
                      type="date"
                      data-ocid="contact.checkout.input"
                      value={form.checkOut}
                      onChange={(e) => handleChange("checkOut", e.target.value)}
                      required
                      className="rounded-sm border-border"
                    />
                  </div>

                  {/* Message */}
                  <div className="md:col-span-2 space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-xs uppercase tracking-widest text-muted-foreground font-medium"
                    >
                      Special Requests
                    </Label>
                    <Textarea
                      id="message"
                      data-ocid="contact.message.textarea"
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Any special requests, dietary requirements, or questions for our concierge..."
                      rows={4}
                      className="rounded-sm border-border resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    data-ocid="contact.error_state"
                    className="mt-4 p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="mt-8">
                  <button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={submitting || !actor}
                    className="w-full btn-gold text-sm tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting
                      ? "Sending Request..."
                      : "Submit Reservation Request"}
                  </button>
                  <p className="text-center text-muted-foreground text-xs mt-4 font-body">
                    Our team responds within 2 hours during business hours (9AM
                    – 8PM EST)
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ---- Footer ----
function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center">
                <span className="text-navy font-display font-bold text-sm">
                  A
                </span>
              </div>
              <span className="font-display text-xl font-bold">
                ABC <span className="text-gold">Hotel</span>
              </span>
            </div>
            <p className="text-white/60 text-sm font-body leading-relaxed max-w-xs">
              Since 2005, ABC Hotel has been New York City's most celebrated
              luxury destination, delivering unforgettable experiences to guests
              from around the world.
            </p>
            <div className="flex gap-4 mt-6">
              <div className="h-px w-16 bg-gold/40 self-center" />
              <span className="text-gold/60 text-xs tracking-widest uppercase">
                Est. 2005
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-gold mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["home", "about", "rooms", "amenities", "contact"].map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    data-ocid={`footer.${id}.link`}
                    onClick={() => scrollTo(id)}
                    className="text-white/60 hover:text-gold transition-colors text-sm capitalize"
                  >
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-gold mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <span>
                  123 Luxury Avenue,
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone size={14} className="text-gold flex-shrink-0" />
                <a
                  href="tel:+18001234567"
                  className="hover:text-gold transition-colors"
                >
                  +1 (800) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail size={14} className="text-gold flex-shrink-0" />
                <a
                  href="mailto:info@abchotel.com"
                  className="hover:text-gold transition-colors"
                >
                  info@abchotel.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs">
          <span>© {year} ABC Hotel. All rights reserved.</span>
          <span>
            Built with <Heart size={10} className="inline text-gold" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ---- App ----
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
