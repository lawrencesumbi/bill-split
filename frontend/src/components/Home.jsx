import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => (
  <div className="home-container">
    <h1>Welcome to Bill Splitting App</h1>
    <h3>Easily split expenses with friends and track who owes what in seconds.</h3>
    <p>
      <Link to="/login">Login</Link> | <Link to="/signup">Sign Up</Link>
    </p>
  </div>
);

export default Home;