import { Container } from "@/components/ui/Container";
import { mapUrl } from "@/data/contact";
import { ContactHeading } from "./ContactHeading";

export function LocationMap() {
  return (
    <section
      id="map"
      aria-labelledby="map-title"
      className="scroll-mt-6 bg-white pt-12 lg:pt-[108px] lg:pb-[67px]"
    >
      <Container>
        <ContactHeading id="map-title" label="Location" title="Where To Find Us" />
        <iframe
          src={mapUrl}
          title="Google map showing Rukn Al Amani General Trading LLC, Bukhatir Tower, Al Majaz 3, Sharjah"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="mt-6 block h-[380px] w-full border-0 bg-[#dbe3e2] lg:h-[568px]"
        />
      </Container>
    </section>
  );
}
