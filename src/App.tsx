import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollTop";
import RouteMeta from "./components/RouteMeta";
const Home = lazy(() => import("./pages/Home/Home"));
const AboutCompany = lazy(() => import("./pages/About/AboutCompany"));
const OurStory = lazy(() => import("./pages/About/OurStory"));
const ClientList = lazy(() => import("./pages/About/ClientList"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const Projects = lazy(() => import("./components/Projects"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const Credentials = lazy(() => import("./components/Credentials"));
const KeyPersonsPage = lazy(() => import("./pages/KeyPersonsPage"));
const Gallery = lazy(() => import("./components/Gallery"));

const Contact = lazy(() => import("./components/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const SaiBalajiMEP = lazy(() => import("./pages/GroupCompanies/SaiBalajiMEP"));
const SaiBalajiPowerControl = lazy(() => import("./pages/GroupCompanies/SaiBalajiPowerControl"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <RouteMeta />
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />

            <Route path="about-company" element={<AboutCompany />} />
            <Route path="our-story" element={<OurStory />} />
            <Route path="client-list" element={<ClientList />} />

            <Route path="products" element={<ProductsPage />} />
            <Route path="projects" element={<Projects />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="credentials" element={<Credentials />} />
            <Route path="key-persons" element={<KeyPersonsPage />} />

            <Route path="gallery" element={<Gallery />} />

            <Route path="contact" element={<Contact />} />

            {/* Group Companies */}
            <Route path="group-companies/mep-llp" element={<SaiBalajiMEP />} />
            <Route path="group-companies/power-control-llp" element={<SaiBalajiPowerControl />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
