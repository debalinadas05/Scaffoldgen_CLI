import Contributor from "./components/Contributor";
import Feature from "./components/Feature";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Organizations from "./components/Organizations";
import GlobalUsersDashboard from "./components/Users";

export default function Home() {
  return (
    <>
    <Navbar />
    <Header />
    <Feature />
    <Contributor />
    <GlobalUsersDashboard />
    <Organizations />
    <Footer />
    </>
  );
}
