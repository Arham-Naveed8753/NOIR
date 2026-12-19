import { PageHead } from "@/components/layout/PageHead";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <PageHead eyebrow="Creative studio" title="We choose what to light">
      {site.description}
    </PageHead>
  );
}
