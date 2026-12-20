import { Fragment } from "react";
import { brands } from "@/content/about";

function Star() {
  return (
    <li className="ab-star" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
      </svg>
    </li>
  );
}

function BrandList({ copy }: { copy?: boolean }) {
  return (
    <ul className="ab-list" aria-hidden={copy}>
      {brands.map((brand) => (
        <Fragment key={brand.name}>
          <li className="ab-item">
            <span className="ab-roll">
              <span className="ab-name">{brand.name}</span>
              <span className={`ab-logo hw-${brand.lettering}`} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  {brand.mark}
                </svg>
                <span>{brand.name}</span>
              </span>
            </span>
          </li>
          <Star />
        </Fragment>
      ))}
    </ul>
  );
}

export function BrandBar() {
  return (
    <section className="ab-brands" aria-labelledby="ab-bt">
      <div className="n-wrap ab-brandshead">
        <h2 className="ab-h2" id="ab-bt">
          Brands we&apos;ve lit
        </h2>
        <p className="ab-side">
          From one-person shops to labels you&apos;ve heard on the radio. Point at a name, or tap
          it, to see its mark.
        </p>
      </div>
      <div className="ab-bar">
        <div className="ab-track">
          {/* Two copies, so the bar can loop without a gap */}
          <BrandList />
          <BrandList copy />
        </div>
      </div>
      <p className="n-wrap ab-note">
        Placeholder brands and marks until your own clients are added.
      </p>
    </section>
  );
}
