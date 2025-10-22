import { Link } from "react-router";
import { FaStar } from "react-icons/fa";

const PopularSkills = ({skills}) => {

  return (
    <section className="w-11/12 mx-auto py-15">
      <h2 className="text-3xl font-bold text-center mb-10 text-green-700">
        Popular Skills
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skill) => (
          <div
            key={skill.skillId}
            className="bg-white shadow-lg rounded-2xl overflow-hidden "
          >
            <img
              src={skill.image}
              alt={skill.skillName}
              className="w-full h-55 object-cover p-2 rounded-2xl"
            />

            <div className="p-4 space-y-3">
              <h3 className="text-xl font-bold">
                {skill.skillName}
              </h3>

              <div className="flex items-center gap-2 text-yellow-500">
                <FaStar />
                <span className="text-gray-500 font-medium">
                  {skill.rating}
                </span>
              </div>

              <p className="text-lg font-bold text-gray-400">
                Price : ${skill.price}
              </p>

              <Link to={`/skillsDetails/${skill.skillId}`}>
                <button className="w-full bg-green-600 text-white py-2 hover:bg-green-700 btn">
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
