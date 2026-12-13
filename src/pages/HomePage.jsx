import Header from '../components/home/Header';
import Hero from '../components/home/Hero';
import Intro from '../components/home/Intro';
import Services from '../components/home/Services';
import Solution from '../components/home/Solution';
import HowWeWork from '../components/home/HowWeWork';
import WhoWeAre from '../components/home/WhoWeAre';
import Partnership from '../components/home/Partnership';
import Insights from '../components/home/Insights';
import Faqs from '../components/home/Faqs';
import Footer from '../components/home/Footer';

export default function HomePage() {
  return (
    <>
      <div className="framer-Y76W3 framer-1fn7tm8" data-layout-template="true" style={{ minHeight: "100vh", width: "auto" }}>
        <Header index={0} />
        <Header index={1} />
        <Header index={2} />
        <div className="framer-1gdz00r-container hidden-1i4lcxp hidden-1r80q2y">
          <div className="framer-FqOJ1 framer-zml47l framer-v-zml47l" data-framer-name="Step 1" data-highlight="true" style={{ height: "100%", width: "100%" }}>
            <div className="framer-13q2hq6" data-framer-name="Container">
              <div className="framer-1at2zzn" data-framer-name="Logo Loading" style={{ mask: "linear-gradient(90deg, rgb(0, 0, 0) -12%, rgb(0, 0, 0) -5.025386996904025%, rgba(0, 0, 0, 0.4) -5%, rgba(0, 0, 0, 0.4) 109.00000000000001%) add", WebkitMask: "linear-gradient(90deg, rgb(0, 0, 0) -12%, rgb(0, 0, 0) -5.025386996904025%, rgba(0, 0, 0, 0.4) -5%, rgba(0, 0, 0, 0.4) 109.00000000000001%) add", opacity: "1", transform: "translate(-50%, -50%)" }}>
                <div className="framer-173v24r" data-framer-name="Replace logo here">
                  <div style={{ position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: "0", right: "0", bottom: "0", left: "0" }} data-framer-background-image-wrapper="true">
                    <img decoding="async" width="143" height="30" src="/assets/images/shared/SFOTyC7WyuhrZkNJJOwgPI5SRQ.svg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition: "center", objectFit: "contain" }} />
                  </div>
                </div>
              </div>
              <div className="framer-gs0pdw" data-framer-name="Top" style={{ transformOrigin: "50% 0% 0" }}>
                <div className="framer-8a4oda" data-framer-name="1">
                  <div className="framer-x09am5" style={{ backgroundColor: "var(--token-fa3e132e-44ba-4b58-9e3d-3da1b2fc22de, rgb(255, 255, 255))", transform: "none", transformOrigin: "50% 100% 0" }} />
                </div>
                <div className="framer-1dr89be" data-framer-name="2">
                  <div className="framer-1nwthpr" style={{ backgroundColor: "var(--token-fa3e132e-44ba-4b58-9e3d-3da1b2fc22de, rgb(255, 255, 255))", transform: "none", transformOrigin: "50% 100% 0" }} />
                </div>
                <div className="framer-qjsg4x" data-framer-name="3">
                  <div className="framer-h7ojb2" style={{ backgroundColor: "var(--token-fa3e132e-44ba-4b58-9e3d-3da1b2fc22de, rgb(255, 255, 255))", transform: "none", transformOrigin: "50% 100% 0" }} />
                </div>
                <div className="framer-domowc" data-framer-name="4">
                  <div className="framer-w539nq" style={{ backgroundColor: "var(--token-fa3e132e-44ba-4b58-9e3d-3da1b2fc22de, rgb(255, 255, 255))", transform: "none", transformOrigin: "50% 100% 0" }} />
                </div>
                <div className="framer-79sxzu" data-framer-name="5">
                  <div className="framer-1jcww2p" style={{ backgroundColor: "var(--token-fa3e132e-44ba-4b58-9e3d-3da1b2fc22de, rgb(255, 255, 255))", transform: "none", transformOrigin: "50% 100% 0" }} />
                </div>
                <div className="framer-141zbf2" data-framer-name="6">
                  <div className="framer-15p8ei6" style={{ backgroundColor: "var(--token-fa3e132e-44ba-4b58-9e3d-3da1b2fc22de, rgb(255, 255, 255))", transform: "none", transformOrigin: "50% 100% 0" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div data-framer-root="" className="framer-w0oIm framer-1KEon framer-kVBKf framer-xJ1Ic framer-ODetw framer-G4n9Q framer-4ScKN framer-LrSIK framer-QeVcb framer-yevVS framer-72rtr7" style={{ minHeight: "100vh", width: "auto", display: "contents" }}>
          <Hero />
          <Intro />
          <Services />
          <Solution />
          <HowWeWork />
          <WhoWeAre />
          <Partnership />
          <Insights />
          <Faqs />
        </div>
        <div id="overlay" />
        <div className="framer-i7rlmn" />
        <Footer />
      </div>
    </>
  );
}
