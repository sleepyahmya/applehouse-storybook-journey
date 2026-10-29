// Placeholder for Milestone 2. The cozy living room will be built here next.
export default function LivingRoomScene({ onLeave }: { onLeave: () => void }) {
  return (
    <main className="scene scene-enter flex flex-col items-center justify-center gap-6 bg-cream px-6 text-center">
      <h1 className="title-banner text-4xl md:text-6xl">Welcome inside!</h1>
      <p className="max-w-md text-xl italic text-muted-foreground">
        The cozy living room is still being painted. Come back soon for the next chapter.
      </p>
      <button className="storybook-button text-xl" onClick={onLeave}>
        Step back outside
      </button>
    </main>
  );
}
