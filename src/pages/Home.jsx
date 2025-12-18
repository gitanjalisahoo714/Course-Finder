import QuoteBox from "../components/QuoteBox";

import learnImg from "../assets/learn.png";
import codeImg from "../assets/code.png";
import careerImg from "../assets/career.png";

const Home = () => {
  return (
    <div className="page">
      <h1>Welcome to Course Finder</h1>
      <p>Find the best courses to grow your skills</p>

      {/* Image Section */}
      <div className="home-images">
        <img src={learnImg} alt="Learn" />
        <img src={codeImg} alt="Code" />
        <img src={careerImg} alt="Career" />
      </div>

      <QuoteBox />
    </div>
  );
};

export default Home;
