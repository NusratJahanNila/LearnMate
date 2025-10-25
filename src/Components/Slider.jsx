import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Slider = ({skills}) => {

  return (
    <div className="w-11/12 mx-auto p-10 bg-blue-50 rounded-lg shadow-sm">
      <h2 className="text-3xl font-bold text-center mb-6">
        Explore Our <span className=" text-blue-900">Categories</span>
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {skills.map((skill) => (
          <SwiperSlide key={skill.skillId}>
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              <img
                src={skill.image}
                alt={skill.skillName}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h3 className="text-white text-xl font-semibold">{skill.category}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
