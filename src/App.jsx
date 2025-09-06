import Header from "./components/Header";
import Landing from "./components/Landing";
import AboutMe from "./components/AboutMe";
import SKills from "./components/Skills";
import Cards from "./components/WhyMe";
import ContactMe from "./components/ContactMe";
import ExpandableCardDemo from "./components/Projects";
import Footer from "./components/Footer";
import Achievements from "./components/Achievements";
import Blogs from "./components/Blogs";
function App() {
  return (
    <div>
      <Header />
      <Landing />
      <AboutMe />
      <SKills />
      <ExpandableCardDemo />
      <Achievements/>
      <Blogs/>
      <Cards />
      <ContactMe />
      <Footer />
    </div>
  );
}
export default App;
