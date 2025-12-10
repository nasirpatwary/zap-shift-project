import { Carousel } from "react-responsive-carousel";
import banner1 from "../../assets/banner/banner1.png"
import banner2 from "../../assets/banner/banner2.png"
import banner3 from "../../assets/banner/banner3.png"
import { Button1, Button2 } from "../../components/ButtonComponent";
import Darkmode from "../shared/Darkmode";
const Banner = () => {
  return (
    <Carousel autoPlay={true} infiniteLoop={true} speed={500}>
      <div className="relative">
        <img className="dark:invert" src={banner1} />
        <div className="absolute md:left-[90px] bottom-8 z-10 text-start space-y-4">
          <p className="max-w-[74ch] dark:text-gray-300 text-gray-500">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
          <div className="flex flex-wrap gap-6 mt-6">
            <Button1>Track Your parcel</Button1>
            <Button2>Be A Rider</Button2>
          </div>
          <Darkmode />
        </div>
      </div>
      <div className="relative">
        <img className="dark:invert" src={banner2} />
        <div className="absolute md:left-[90px] left-2 bottom-0 md:bottom-8 z-10 text-start space-y-4">
          <p className="max-w-[74ch] dark:text-gray-300 text-gray-500">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
          <div className="flex flex-wrap gap-6 mt-6">
            <Button1>Track Your parcel</Button1>
            <Button2>Be A Rider</Button2>
          </div>
          <Darkmode />
        </div>
      </div>
      <div className="relative">
        <img className="dark:invert" src={banner3} />
        <div className="absolute md:left-[90px] bottom-8 z-10 text-start space-y-4">
          <p className="max-w-[74ch] dark:text-gray-300 text-gray-500">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
          <div className="flex flex-wrap gap-6 mt-6">
            <Button1>Track Your parcel</Button1>
            <Button2>Be A Rider</Button2>
          </div>
          <Darkmode />
        </div>
      </div>
    </Carousel>
  );
}

export default Banner