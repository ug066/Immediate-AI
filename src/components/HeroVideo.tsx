export default function HeroVideo() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="https://videos.pexels.com/video-files/7578623/7578623-hd_2048_1080_25fps.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="A trader analyzing a market chart"
      />
      {/* soft fade from the hero section above */}
      <div
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f7f5f0] to-transparent"
        aria-hidden="true"
      />
      {/* soft fade into the dark ticker below */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0c0e12] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
