import About from "./About";
import Contact from "./Contact";
import Hero from "./Hero";
import Project from "./Project";
import Quote from "./Quote";
import Skill from "./Skill";

const MainContent = () => {
    return (
        <div className="container pb-10">
            <Hero />
            <Quote />
            <Project />
            <Skill />
            <About />
            <Contact />
        </div>
    );
};

export default MainContent;
