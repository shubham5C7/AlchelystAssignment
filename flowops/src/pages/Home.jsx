import CapitalEvents from "./CapitalEvents";
import NavWorkflows from "./NavWorkflows";
import OtherWorkflows from "./OtherWorkflows";
import Payments from "./Payments";
import Reports from "./Reports";

const Home = () => {
  return (
    <div className="space-y-8 overflow-auto h-full pr-2">

      <NavWorkflows />

      <Payments />

      <Reports />

      <CapitalEvents />

      <OtherWorkflows />

    </div>
  );
};

export default Home;