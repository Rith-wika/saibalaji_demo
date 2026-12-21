import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ChevronRight, Check } from "lucide-react";


const services = [
  {
    id: "electrical-elv",
    title: "Electrical & ELV Services",
    points: [
      "HT & LT Electrical Works",
      "Electrification",
      "Transformer, DG & UPS installations",
      "Cable laying, tray works & terminations",
      "Earthing & Lightning Protection Systems",
      "Electrical Testing & Commissioning",
      "CCTV & Surveillance",
      "Access Control Systems",
      "Public Address Systems",
      "Structured Cabling",
      "Building Management Systems (BMS)",
    ],
    image: "/services/electrical.jpeg",
  },
  {
    id: "fire-fighting",
    title: "Fire Fighting Services",
    points: [
      "Fire hydrant systems",
      "Sprinkler systems",
      "Fire alarm & detection systems",
      "Fire pump rooms & testing",
      "Statutory compliance & approvals",
    ],
    image: "/services/firefighting.jpg",
  },
  {
    id: "plumbing",
    title: "Plumbing Services",
    points: [
      "Internal & external plumbing systems",
      "Water supply & drainage systems",
      "STP / WTP / Rainwater harvesting",
      "Pumping systems & pressure boosting",
    ],
    image: "/services/plumbing.jpeg",
  },
  {
    id: "hvac",
    title: "HVAC Services",
    points: [
      "Centralized & VRF / VRV Air Conditioning Systems",
      "Chilled Water, AHU & FCU Systems",
      "Ventilation, Fresh Air & Exhaust Systems",
      "Ducting with Thermal & Acoustic Insulation",
      "Installation, Testing & Commissioning",
    ],
    image: "/services/hvac.jpeg",
  },
];

const ServicesCarousel = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
        {services.map((service) => (
          <div key={service.id} className="h-full">
            <Dialog>
              <DialogTrigger asChild>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="cursor-pointer h-full"
                >
                  <Card className="h-full border-primary/20 hover:border-accent transition-all overflow-hidden group">
                    <CardContent className="p-0 flex flex-col h-full">
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors">
                          {service.title}
                        </h3>
                        <ul className="space-y-2 mb-4 flex-grow">
                          {service.points.slice(0, 4).map((point, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start">
                              <span className="mr-2 text-accent">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                          {service.points.length > 4 && (
                            <li className="text-sm text-accent italic pl-3">
                              +{service.points.length - 4} more...
                            </li>
                          )}
                        </ul>
                        <div className="text-accent text-sm font-semibold mt-auto flex items-center">
                          View Details <ChevronRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-3xl text-primary">{service.title}</DialogTitle>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-6 mt-4">
                  <div className="aspect-video rounded-lg overflow-hidden shadow-md">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Key Services:</h4>
                    <ul className="space-y-3">
                      {service.points.map((point, i) => (
                        <li key={i} className="flex items-start text-muted-foreground">
                          <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        ))}
    </div>
  );
};

export default ServicesCarousel;
