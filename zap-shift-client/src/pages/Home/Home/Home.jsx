import axios from "axios"
import Banner from "../Banner"
import BrandLogo from "../BrandLogo"
import HowItWorks from "../HowItWorks"
import Reviews from "../Reviews"
import { Suspense } from "react"
const Home = () => {
  const loadData = axios.get("/reviews.json")
  return (
    <section>
      <Banner />
      <HowItWorks />
      <BrandLogo />
      <Suspense>
        <Reviews loadData={loadData} />
      </Suspense>
    </section>
  );
}

export default Home