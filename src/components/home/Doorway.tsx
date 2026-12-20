import { ScenePicture } from "@/components/ui/ScenePicture";

export function Doorway() {
  return (
    <section className="n-doorway" aria-label="The door">
      <div className="n-stage">
        <ScenePicture
          wide="/images/door3d_wide.webp"
          tall="/images/door3d_tall.webp"
          alt="A dark corridor ending in a door, swinging open onto a neon room"
        />
        <div className="n-flood" />
        <div className="n-doorcopy">
          <div className="n-fog n-tall" />
          <div className="n-wrap n-foot-row">
            <h2 className="nr-display n-headline">
              The door
              <br />
              is open
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
