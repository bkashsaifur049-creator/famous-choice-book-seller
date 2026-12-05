import Hero from "../components/Hero";
import Showcase from "../components/Showcase";
import Books from "@/components/Books";
import Articles from "../components/Articles";
import Footer from "@/components/Footer";
export default function Home() {
  return <>
 <section style={{ height: "1500px", padding: 40 }}>
   <Hero />
    <Showcase />
    <Books />
    <Articles />
<Footer />

      </section>
 


  </>
}
