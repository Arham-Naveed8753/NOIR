import { ReelVideo } from "./ReelVideo";

export function Reel() {
  return (
    <section className="n-reel" aria-label="Showreel">
      <div className="n-reelstage">
        <h2 className="nr-display n-reelword n-reelword-a">Lit in</h2>
        <h2 className="nr-display n-reelword n-reelword-b">motion</h2>
        <div className="n-reelbox">
          <ReelVideo />
          <span className="n-reelchip">Placeholder reel</span>
        </div>
      </div>
    </section>
  );
}
