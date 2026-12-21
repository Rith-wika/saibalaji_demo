import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail } from "lucide-react";
import keypersonsImage from "@/assets/key-persons.jpg";

const KeyPersonsPage = () => {
  const keyPersons = [
    {
      name: "Mr. A. Ramaprabhu",
      position: "Managing Director",
      image: "/persons/ramaprabhu.jpg",
      mail: "ramaprabhu@saibalajiinfra.com",
      phone: "+91 9848246533",
    },
    {
      name: "Mr. A. Purushottamu",
      position: "Executive Director",
      image: "/persons/purshottamu.jpg",
      mail: "purushottamu@saibalajiinfra.com",
      phone: "+91 9848494706",
    },
    {
      name: "Mr. Hari Shankar Ray",
      position: "VP, Contracts",
      image: "persons/harishankarray.jpg",
      mail: "harishankar@saibalajiinfra.com",
      phone: "+91 9848745295",
    },
    {
      name: "Mr. B.Shivaiah",
      position: "Procurement Head",
      image: "persons/shivaiah.jpg",
      mail: "shivaiah@saibalajiinfra.com",
      phone: "+91 9642311153",
    },
    {
      name: "Mr. Nayaz Ur Rahaman",
      position: "GM- MEP",
      image: "persons/nayazurrahaman.jpeg",
      mail: "saibalajimepgm@saibalajiinfra.com",
      phone: "+91 88842 19052",
    },
    {
      name: "Mr. W.Prasad",
      position: "AVP- Projects",
      image: "persons/prasad.jpeg",
      mail: "prasad.w@saibalajiinfra.com",
      phone: "+91 7207974311",
    },
    // Images to be added later: set `image` to the photo path (e.g. "persons/name.jpg")
    {
      name: "Mr. Irgam Reddy",
      position: "GM- Accounts",
      image: "/persons/Irgam%20Reddy.jpg",
      mail: "iragamreddy@saibalajiinfra.com",
      phone: "+91 97049 67983",
    },
    {
      name: "Mr. Venkat Reddy",
      position: "Sr. Manager Billing",
      image: "/persons/Venkat%20Reddy.jpeg",
      mail: "venkatreddy@saibalajiinfra.com",
      phone: "+91 9951530261",
    },
    {
      name: "Ms. Jayalaxmi",
      position: "Purchase Manager",
      image: "/persons/Jayalaxmi.jpeg",
      mail: "jayalakshmi@saibalajiinfra.com",
      phone: "+91 91003 36007",
    },
    {
      name: "Mr. Veera Ramesh",
      position: "QS- Manager",
      image: "/persons/Veera%20Ramesh.jpeg",
      mail: "veeraramesh@saibalajiinfra.com",
      phone: "+91 96422 41494",
    },
    {
      name: "Mr. Aman Verma",
      position: "Manager- Business Development",
      image: "/persons/Aman%20Verma.jpg",
      mail: "aman.verma@saibalajiinfra.com",
      phone: "+91 7013696192",
    },
    {
      name: "Mr. Bimalendu Payara",
      position: "General Manager",
      image: "/persons/Bimalendu%20Payara.jpeg",
      mail: "bimalendupayra@saibalajinfra.com",
      phone: "+91 70214 35672",
    },
    {
      name: "Mr. Satheesh K",
      position: "Regional Manager",
      image: "/persons/Sateesh.jpeg",
      mail: "satish.k@saibalajiinfra.com",
      phone: "+91 86393 68573",
    },
    {
      name: "Mr. Arvind Kadam",
      position: "AVP- Projects",
      image: "/persons/Arvind%20Kadam.jpeg",
      mail: "arvindkadam@saibalajiinfra.com",
      phone: "+91 89283 31821",
    },
    {
      name: "Mr. Vijayshankar",
      position: "Sr. Project Manager",
      image: "/persons/Vijay%20Shankar.jpeg",
      mail: "vijayshankar@saibalajiinfra.com",
      phone: "+91 88923 46162",
    },
    {
      name: "Ms. Dodla Sharada",
      position: "Accounts Executive",
      image: "/persons/Dodla%20Sharada.jpg",
      mail: "sharadha@saibalajiinfra.com",
      phone: "+91 83094 14489",
    },
  ];

  return (
    <div className="min-h-screen ">
      {/* Header */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={keypersonsImage}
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
              Key Persons
            </h1>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl text-foreground md:text-6xl font-bold mb-6">Leadership Team</h1>
            <p className="text-xl text-foreground max-w-3xl mx-auto">
              Meet the visionaries driving excellence in electrical infrastructure
            </p>
          </motion.div>
        </div>
      </section>

      {/* Director Messages */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          {/* Grid: 3 cards per row for better vertical layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 items-start">
            {keyPersons.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-large transition-spring border-border/50 h-full flex flex-col">

                  {/* Image Section */}
                  <div className="relative h-[400px] w-full">
                    {person.image ? (
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover object-top transition-smooth duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                        <span className="text-6xl font-bold text-primary/40">
                          {person.name
                            .replace(/^(Mr|Ms|Mrs)\.?\s*/i, "")
                            .split(" ")
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content Section */}
                  <CardContent className="p-6 flex flex-col items-center text-center bg-white flex-grow">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      {person.name}
                    </h2>
                    <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-6 block">
                      {person.position}
                    </span>

                    <div className="w-full h-px bg-border/50 mb-6" />

                    <div className="flex items-center justify-center gap-6 w-full">
                      <a
                        href={`tel:${person.phone}`}
                        className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:shadow-md hover:scale-110"
                        title={person.phone}
                      >
                        <Phone className="w-5 h-5" />
                      </a>

                      {person.mail && (
                        <a
                          href={`mailto:${person.mail}`}
                          className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:shadow-md hover:scale-110"
                          title={person.mail}
                        >
                          <Mail className="w-5 h-5" />
                        </a>
                      )}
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

export default KeyPersonsPage;