import { Link } from "react-router";
import { FaStar } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";

const PopularSkills = ({ skills }) => {
  // animation
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      once: true,
    });
  }, []);


  return (
    <section className="w-11/12 mx-auto py-15">
      <h2 className="text-3xl font-bold text-center " data-aos="fade-down">
        Popular <span className="text-blue-900">Skills</span>
      </h2>
      <p className="text-center my-5 text-gray-500" data-aos="fade-up">Explore the most in-demand skills in your area — handpicked from top-rated providers.<br></br>
        Learn something new or improve your talent with affordable, high-quality sessions.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" data-aos="fade-up" data-aos-delay="100">
        {skills.map((skill) => (
          <div
            key={skill.skillId}
            className="bg-white shadow-lg rounded-2xl overflow-hidden h-80"
          >
            <img
              src={skill.image}
              alt={skill.skillName}
              className="w-full h-40 object-cover p-2 rounded-2xl"
            />

            <div className="p-4 space-y-2">
              <h3 className="text-xl font-bold">
                {skill.skillName}
              </h3>

              <div className="flex justify-between items-center" >
                <p className="text-lg font-bold text-blue-900">
                  Price : ${skill.price}
                </p>

                <div className="flex items-center gap-2 text-yellow-500">
                  <FaStar />
                  <span className="text-gray-500 font-medium">
                    {skill.rating}
                  </span>
                </div>
              </div>

              <Link to={`/skillsDetails/${skill.skillId}`}>
                <button className="w-full bg-blue-900 text-white py-2 hover:bg-blue-800 btn">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularSkills;
