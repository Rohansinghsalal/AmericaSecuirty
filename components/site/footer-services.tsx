import { ServicesList } from "./services-list"

export default function FooterServices() {
  return (
    <section aria-labelledby="footer-services" className="mt-10">
      <h2 id="footer-services" className="sr-only">
        Services
      </h2>
      <ServicesList withCategoryHeadings />
    </section>
  )
}
