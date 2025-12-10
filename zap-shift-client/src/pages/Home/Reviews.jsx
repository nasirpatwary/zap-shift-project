import { use } from "react";
import Container from "../shared/Container";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Testimonials from "../shared/Testimonials";
const Reviews = ({ loadData }) => {
  const { data } = use(loadData);
  return (
    <Container className="mt-16">
      <div className="text-center space-y-2">
        <h3 className="text-2xl md:text-3xl font-bold text-secondary dark:text-gray-300">
          What our customers are sayings
        </h3>
        <p className="text-gray-500 max-w-[74ch] mx-auto dark:text-gray-300">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>
      <Swiper
        loop={true}
        speed={1200}
        spaceBetween={30}
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"3"}
        coverflowEffect={{
          rotate: 30,
          stretch: 50,
          depth: 200,
          modifier: 1,
          scale: 0.75,
          slideShadows: true,
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper mt-12"
      >
        {data.map((reviews) => (
          <SwiperSlide key={reviews.id}>
            <Testimonials reviews={reviews} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
};

export default Reviews;
