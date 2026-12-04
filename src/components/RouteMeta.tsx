import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "SAI BALAJI Infra India";

const META: Record<string, { title: string; description: string }> = {
  "/": {
    title: `${SITE} | Leading Electrical Infrastructure Solutions`,
    description: "SAI BALAJI Infra India Pvt. Ltd. - Your Satisfaction Is Our Mission. Leading electrical infrastructure, transmission lines, solar EPC, and substation development across India.",
  },
  "/about-company": { title: `About Our Company | ${SITE}`, description: "Learn about SAI BALAJI Infra India, our leadership, capabilities and what sets us apart." },
  "/our-story": { title: `Our Story | ${SITE}`, description: "Our journey from 2002: milestones of growth in electrical, MEP and manufacturing." },
  "/client-list": { title: `Our Clients | ${SITE}`, description: "Leading developers and institutions that trust SAI BALAJI, with our company registration details." },
  "/products": { title: `Products | ${SITE}`, description: "LV panels, busways and cable management systems manufactured by SAI BALAJI." },
  "/projects": { title: `Projects | ${SITE}`, description: "Completed and ongoing electrical, MEP and infrastructure projects across India." },
  "/services": { title: `Services | ${SITE}`, description: "Electrical, plumbing, fire fighting, ELV and HVAC services delivered end to end." },
  "/credentials": { title: `Credentials & Certifications | ${SITE}`, description: "ISO certifications, licences and achievements of SAI BALAJI Infra India." },
  "/key-persons": { title: `Key Persons | ${SITE}`, description: "Meet the leadership and key people behind SAI BALAJI Infra India." },
  "/gallery": { title: `Gallery | ${SITE}`, description: "Photos of our work in action across projects." },
  "/contact": { title: `Contact Us | ${SITE}`, description: "Get in touch with SAI BALAJI Infra India for your electrical and MEP project needs." },
  "/group-companies/mep-llp": { title: `Sai Balaji MEP LLP | ${SITE}`, description: "Integrated Mechanical, Electrical and Plumbing services by Sai Balaji MEP LLP." },
  "/group-companies/power-control-llp": { title: `Sai Balaji Power Controls LLP | ${SITE}`, description: "CPRI tested LV panels, busways and cable trays from Sai Balaji Power Controls LLP. Download our brochure and profile." },
};

/** Sets a page-specific title and meta description on every route change. */
const RouteMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const m = META[key] ?? META["/"];
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", m.description);
  }, [pathname]);
  return null;
};

export default RouteMeta;
