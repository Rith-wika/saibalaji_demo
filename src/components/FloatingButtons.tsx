import { useState, useEffect, useRef } from "react";
import { Phone, Mail, Share2, Plus, BookOpen, FileText } from "lucide-react";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

/** Phones: one small button that opens Call / Email / Share / downloads, and fades while scrolling down. */
export interface MobileLauncherDocs {
  brochureHref: string;
  brochureName: string;
  profileHref: string;
  profileName: string;
}

const DEFAULT_DOCS: MobileLauncherDocs = {
  brochureHref: "/Brochure-%20Sai%20Balaji%20Power%20Controls%20LLP.pdf",
  brochureName: "Sai Balaji Brochure.pdf",
  profileHref: "/Profile%20-%20Sai%20Balaji%20Infra%20India%20Pvt.%20Ltd.pdf",
  profileName: "Sai Balaji Profile.pdf",
};

export const MobileLauncher = ({ docs = DEFAULT_DOCS, docsOnly = false }: { docs?: MobileLauncherDocs; docsOnly?: boolean }) => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 120);
      if (y > last) setOpen(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const share = () => {
    if (navigator.share) navigator.share({ title: document.title, url: window.location.href }).catch(() => {});
    setOpen(false);
  };

  const allItems = [
    { label: "Call", icon: <Phone size={18} />, href: "tel:+919014467222" },
    { label: "Email", icon: <Mail size={18} />, href: "mailto:tenders@saibalajiinfra.com" },
    { label: "Share", icon: <Share2 size={18} />, onClick: share },
    { label: "Brochure", icon: <BookOpen size={18} />, href: docs.brochureHref, download: docs.brochureName },
    { label: "Profile", icon: <FileText size={18} />, href: docs.profileHref, download: docs.profileName },
  ];
  const items = docsOnly ? allItems.filter((it) => it.label === "Brochure" || it.label === "Profile") : allItems;

  return (
    <div
      className={`fixed right-3 z-50 flex flex-col items-end gap-2 transition-all duration-300 ${hidden && !open ? "translate-y-4 opacity-30" : "opacity-100"}`}
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)" }}
    >
      {open && (
        <>
          <button aria-label="Close menu" className="fixed inset-0 -z-10 cursor-default" onClick={() => setOpen(false)} />
          {items.map((it) => {
            const cls =
              "flex items-center gap-2 rounded-full bg-white py-2 pl-3 pr-4 text-sm font-semibold text-primary shadow-lg border border-accent/30 active:scale-95";
            return it.href ? (
              <a key={it.label} href={it.href} download={it.download} className={cls} onClick={() => setOpen(false)}>
                <span className="text-accent">{it.icon}</span>
                {it.label}
              </a>
            ) : (
              <button key={it.label} type="button" onClick={it.onClick} className={cls}>
                <span className="text-accent">{it.icon}</span>
                {it.label}
              </button>
            );
          })}
        </>
      )}
      <button
        type="button"
        aria-label={open ? "Close quick actions" : "Open quick actions"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="grid h-11 w-11 place-items-center rounded-full bg-accent text-white shadow-lg"
      >
        <Plus size={22} className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
      </button>
    </div>
  );
};

const FloatingButtons = () => {
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [mailOpen, setMailOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Use refs for tap counters to persist across renders
  const phoneTapRef = useRef(0);
  const mailTapRef = useRef(0);
  const shareTapRef = useRef(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 768);

      const handleResize = () => setIsMobile(window.innerWidth < 768);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const handlePhoneTap = () => {
    if (!isMobile) {
      window.location.href = "tel:+919014467222";
      return;
    }

    phoneTapRef.current++;
    if (phoneTapRef.current === 1) {
      setPhoneOpen(!phoneOpen);
      setTimeout(() => (phoneTapRef.current = 0), 350);
    } else if (phoneTapRef.current === 2) {
      window.location.href = "tel:+919014467222";
      phoneTapRef.current = 0;
    }
  };

  const handleMailTap = () => {
    if (!isMobile) {
      window.location.href = "mailto:tenders@saibalajiinfra.com";
      return;
    }

    mailTapRef.current++;
    if (mailTapRef.current === 1) {
      setMailOpen(!mailOpen);
      setTimeout(() => (mailTapRef.current = 0), 350);
    } else if (mailTapRef.current === 2) {
      window.location.href = "mailto:tenders@saibalajiinfra.com";
      mailTapRef.current = 0;
    }
  };

  const handleShareTap = () => {
    if (!isMobile) return;

    shareTapRef.current++;
    if (shareTapRef.current === 1) {
      setShareOpen(!shareOpen);
      setTimeout(() => (shareTapRef.current = 0), 350);
    } else if (shareTapRef.current === 2) {
      if (navigator.share) {
        navigator.share({
          title: "Website",
          url: "https://www.sriainfotech.com/",
        });
      }
      shareTapRef.current = 0;
    }
  };

  if (isMobile) return <MobileLauncher />;

  return (
    <div className="fixed right-2 top-1/4 z-50 flex flex-col gap-3 items-end">

      {/* PHONE */}
      <div
        className={`
          bg-accent h-12 flex items-center shadow-lg rounded-md transition-all duration-500 ease-in-out overflow-hidden cursor-pointer
          ${phoneOpen ? "w-[200px]" : "w-12"}
        `}
        onMouseEnter={() => !isMobile && setPhoneOpen(true)}
        onMouseLeave={() => !isMobile && setPhoneOpen(false)}
        onClick={handlePhoneTap}
      >
        <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 text-white">
          <Phone size={20} />
        </div>

        <div className={`whitespace-nowrap text-white font-medium pr-4 transition-opacity duration-300 ${phoneOpen ? "opacity-100" : "opacity-0"}`}>
          +91 90144 67222
        </div>
      </div>

      {/* MAIL */}
      <div
        className={`
          bg-accent h-12 flex items-center shadow-lg rounded-md transition-all duration-500 ease-in-out overflow-hidden cursor-pointer
          ${mailOpen ? "w-[330px]" : "w-12"}
        `}
        onMouseEnter={() => !isMobile && setMailOpen(true)}
        onMouseLeave={() => !isMobile && setMailOpen(false)}
        onClick={handleMailTap}
      >
        <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 text-white">
          <Mail size={20} />
        </div>

        <div className={`whitespace-nowrap text-white font-medium pr-2 transition-opacity duration-300 ${mailOpen ? "opacity-100" : "opacity-0"}`}>
          tenders@saibalajiinfra.com
        </div>
      </div>

      {/* SHARE */}
      <div
        className={`
          bg-accent h-12 flex items-center shadow-lg rounded-md transition-all duration-500 ease-in-out overflow-hidden cursor-pointer
          ${shareOpen ? "w-[200px]" : "w-12"}
        `}
        onMouseEnter={() => !isMobile && setShareOpen(true)}
        onMouseLeave={() => !isMobile && setShareOpen(false)}
        onClick={handleShareTap}
      >
        <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 text-white">
          <Share2 size={20} />
        </div>

        <div className={`flex gap-4 items-center transition-opacity duration-300 ${shareOpen ? "opacity-100" : "opacity-0"}`}>
          <div className="flex justify-center gap-4 text-lg text-white">

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn className="text-white hover:text-orange-400 cursor-pointer" />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61571209246369"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="text-white hover:text-orange-400 cursor-pointer" />
            </a>

            <a
              href="https://www.youtube.com/@SaibalajiInfraIndiaPvtLtd"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="text-white hover:text-orange-400 cursor-pointer" />
            </a>

            <a
              href="https://www.instagram.com/sai_balaji_infra_india_pvt_ltd/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="text-white hover:text-orange-400 cursor-pointer" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingButtons;