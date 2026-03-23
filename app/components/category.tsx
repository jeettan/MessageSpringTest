import SportCard from "./card";

export default function Category() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-8">
      <h2 className="text-2xl font-bold sm:text-3xl">Category</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        <SportCard title="FOOTBALL" image="/assets/football.jpg" />
        <SportCard title="BASKETBALL" image="/assets/basketball.jpg" flip />
        <SportCard title="CAR SPORT" image="/assets/car.jpg" />
        <SportCard title="TABLE TENNIS" image="/assets/tabletennis.jpg" flip />
      </div>
    </div>
  );
}
