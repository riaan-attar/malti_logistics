import Header from './Header';
import Footer from './Footer';
import CtaBanner from './CtaBanner';

export default function PageLayout({ children, showCta = true }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      {showCta && <CtaBanner />}
      <Footer />
    </>
  );
}
