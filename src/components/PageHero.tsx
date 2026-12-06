import { motion } from "framer-motion";
import photo81 from "@/assets/engagement/0081-cropped.jpg";
import photo64 from "@/assets/engagement/0064-full.jpg";
import photo66 from "@/assets/engagement/0066-full.jpg";
import { usePhotoLightbox, type Photo } from "@/components/PhotoLightbox";
import "./PageHero.css";

const photos: Photo[] = [
  { src: photo81, alt: "Meredith and Gideon embracing in the sunlit garden" },
  { src: photo64, alt: "Meredith and Gideon smiling together beside a stone terrace" },
  { src: photo66, alt: "Meredith and Gideon standing together beside the lake" },
];

const PageHero = () => {
  const lightbox = usePhotoLightbox(photos);

  return (
    <section className="hotel-photo-section pt-24 md:pt-32 pb-16 md:pb-24 flex flex-col items-center px-6" aria-label="Meredith and Gideon's photos">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="hotel-photo-row"
      >
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => lightbox.open(index)}
            aria-label={`View larger photo: ${photo.alt}`}
            className="hotel-photo-card cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
          >
            <img src={photo.src} alt={photo.alt} className="hotel-photo-image" decoding="async" />
          </button>
        ))}
      </motion.div>
      {lightbox.element}
    </section>
  );
};

export default PageHero;
