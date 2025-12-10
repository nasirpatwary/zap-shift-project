import Marquee from "react-fast-marquee";
import brand1 from "../../assets/brands/amazon_vector.png";
import brand2 from "../../assets/brands/amazon.png";
import brand3 from "../../assets/brands/casio.png";
import brand4 from "../../assets/brands/moonstar.png";
import brand5 from "../../assets/brands/randstad.png";
import brand6 from "../../assets/brands/star.png";
import brand7 from "../../assets/brands/start_people.png";
import Container from "../shared/Container";
const BrandLogo = () => {
  return (
    <Container className="mt-16">
      <h3 className="text-2xl md:text-3xl text-center font-bold text-secondary dark:text-gray-300">
        We've helped thousands of sales teams
      </h3>
      <Marquee speed={50} pauseOnHover={true} className="cursor-pointer">
        <div className="grid grid-cols-7 items-center mt-8">
          <div>
            <img src={brand1} alt="" />
          </div>
          <div>
            <img src={brand2} alt="" />
          </div>
          <div>
            <img src={brand3} alt="" />
          </div>
          <div>
            <img src={brand4} alt="" />
          </div>
          <div>
            <img src={brand5} alt="" />
          </div>
          <div>
            <img src={brand6} alt="" />
          </div>
          <div>
            <img src={brand7} alt="" />
          </div>
        </div>
      </Marquee>
    </Container>
  );
};

export default BrandLogo;
