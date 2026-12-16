import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Target, TrendingUp } from "lucide-react";
import ourStoryImage from "@/assets/our-story.jpg";
import JourneySection from "./JourneySection";
import ExcellenceTimeline from "./ExcellenceTimeline";

const OurStory = () => {
  const stats = [
    { icon: Award, value: "40+", label: "Years Experience" },
    { icon: Users, value: "500+", label: "Expert Team" },
    { icon: Target, value: "1000+", label: "Projects Completed" },
    { icon: TrendingUp, value: "98%", label: "Client Satisfaction" },
  ];

  return (
    <div className="min-h-screen ">
      {/* Header */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={ourStoryImage}
            alt="Electrical Infrastructure"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/80" />
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
              Built on trust, quality, and a commitment to excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview - Journey */}
      <section className="py-24 bg-background">
        <div className="w-full px-4 md:px-10 lg:px-16">
          <div className="text-center text-4xl font-bold text-accent mb-0">
            Our Journey – Milestones of Growth
          </div>

          <JourneySection />
        </div>
      </section>

      {/* 24 Years of Excellence */}
      <section className="py-20 bg-gray-50">
        <div className="w-full px-4 md:px-10 lg:px-16">
          <ExcellenceTimeline />

          {/* Capability cards (MEP-style) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Electrical", img: "/images/electrical.png", text: "HT/LT installations, transformers and power distribution systems for industrial and commercial needs." },
              { title: "Fire Fighting", img: "/images/fire_fighting.png", text: "Hydrant, sprinkler, alarm and detection systems ensuring safety and statutory compliance." },
              { title: "Plumbing & PHE", img: "/images/plumbing.png", text: "Water supply, drainage and public health engineering networks for buildings and campuses." },
              { title: "HVAC", img: "/images/hvac.png", text: "Central air conditioning, chilled water, ventilation and ducting systems for optimal climate control." },
              { title: "ELV Works", img: "/services/elv.jpeg", text: "CCTV, access control, fire alarm, PA and structured networking systems for smart, secure buildings." },
              { title: "66/11KV", img: "/images/substation_11kv.png", text: "Substation and high-tension infrastructure, from installation through testing and commissioning." },
              { title: "LT Panels", img: "/images/lt_panels.png", text: "In-house manufactured, CPRI type-tested LT panels built for safety, quality and compliance." },
              { title: "Busways & Rising Main", img: "/images/busways.png", text: "Busduct and rising main systems for efficient, reliable power distribution in high-rise buildings." },
              { title: "Cable Management", img: "/images/cable_management.png", text: "Perforated and ladder cable trays and raceways, customised to site requirements." },
              { title: "WTP / HTP", img: "/images/wtp_htp.png", text: "Water and sewage treatment plant works supporting sustainable building infrastructure." },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              >
                <Card className="h-full border-primary/10 hover:border-accent transition-all duration-300 overflow-hidden group hover:shadow-lg">
                  <CardContent className="p-0">
                    <div className="aspect-video bg-muted overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/600x400?text=${encodeURIComponent(item.title)}`;
                        }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;
