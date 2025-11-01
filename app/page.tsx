import EventCard from "@/components/EventCard";
import CardEvents from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import events from "@/lib/constants";

const Home = () => {
  return (
    <section>
      <h1 className="text-center">
        The hub for Every Dev <br /> Event You can&apos;t Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place
      </p>
      <ExploreBtn />

      <div className="mt-20 space-y-2">
        <h3>Featured Events</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 ">
          {events.map((event) => (
            <EventCard
              key={event.title}
              image={event.image}
              title={event.title}
              location={event.location}
              date={event.date}
              slug={event.slug}
              time={event.time}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Home;
