import Header from "./Header";
import Footer from "./Footer";
import "../App.css";

export default function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu" tabIndex="-1">{children}</main>
      <Footer />
    </>
  );
}
