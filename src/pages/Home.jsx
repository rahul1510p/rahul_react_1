import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Recommended from "../components/Recommended";
import Upcoming from "../components/Upcoming";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Recommended />
      <Upcoming />
    </>
  );
}