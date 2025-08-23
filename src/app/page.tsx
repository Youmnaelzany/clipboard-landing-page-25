import AnyWhere from "../components/AnyWhere";
import ClipboardFor from "../components/ClipboardFor";
import Companies from "../components/Companies";
import Footer from "../components/Footer";
import History from "../components/History";
import Snippets from "../components/Snippets";
import Supercharge from "../components/Supercharge";

export default function Home() {
  return (
    <main className="">
      <History />
      <Snippets />
      <AnyWhere />
      <Supercharge />
      <Companies />
      <ClipboardFor />
      <Footer />
    </main>
  );
}
