import { Link } from "react-router-dom";
import { useState } from "react";
import "./css/form.css";

const BusRouteForm = () => {
  const [selectedRoute, setSelectedRoute] = useState("");

  const handleRouteChange = (event) => {
    setSelectedRoute(event.target.value);
  };

  return (
    <form className="landing-page-from">
      <label htmlFor="route">Choose Route:</label>
      <select
        id="route"
        name="route"
        value={selectedRoute}
        onChange={handleRouteChange}
        required
      >
        <option value="">-- Select Route --</option>
        <option value="indrapuri">Bansal to Indrapuri</option>
        <option value="piplani">Bansal to piplani</option>
        <option value="ayodhya">Bansal to ayodhya</option>
        <option value="prabhatam">Bansal to prabhatam</option>
        <option value="patel nagar">Bansal to patel nagar</option>
        <option value="annandnagar">Bansal to Anand Nagar</option>
      </select>
      <br />
      {selectedRoute && (
        <Link to={`/bus-route?route=${selectedRoute}`}>
          <button className="landing-page-from-button " type="button">
            View Route
          </button>
        </Link>
      )}
    </form>
  );
};

export default BusRouteForm;
