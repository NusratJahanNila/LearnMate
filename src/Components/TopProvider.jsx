import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import alexImg from '../assets/alex.jpg'
import rinaImg from '../assets/rina.jpg'
import imranImg from '../assets/imran.jpg'
import mayaImg from '../assets/maya.jpg'

const TopProvider = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      once: true,
    });
  }, []);


  return (
    <section className="w-11/12 mx-auto my-10 bg-blue-50 rounded-2xl p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div data-aos="fade-right">
          <h2 className="text-3xl font-bold mb-4">
            👨🏻‍💼 Our Top <span className="text-blue-900 ">Contributors</span>
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Meet some of the amazing individuals who make our learning community
            thrive. These top contributors share their skills, inspire others,
            and help keep the spirit of collaboration alive at SkillSwap.
          </p>
        </div>

        {/* Right card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" data-aos="fade-left" >

            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 flex items-center gap-4">
              <img
                src={alexImg}
                alt=''
                className="w-16 h-16 object-cover rounded-full border-2 border-blue-900"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Alex Martin
                </h3>
                <p className="text-gray-500 text-sm">alex@learnmate.com</p>
              </div>
            </div>


            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 flex items-center gap-4">
              <img
                src={rinaImg}
                alt=''
                className="w-16 h-16 object-cover rounded-full border-2 border-blue-900"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Rina Das
                </h3>
                <p className="text-gray-500 text-sm">rina@learnmate.com"</p>
              </div>
            </div>


            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 flex items-center gap-4">
              <img
                src={imranImg}
                alt=''
                className="w-16 h-16 object-cover rounded-full border-2 border-blue-900"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Imran Khan
                </h3>
                <p className="text-gray-500 text-sm">imran@learnmate.com</p>
              </div>
            </div>


            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 flex items-center gap-4">
              <img
                src={mayaImg}
                alt=''
                className="w-16 h-16 object-cover rounded-full border-2 border-blue-900"></img>
              
             <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Maya
                </h3>
                <p className="text-gray-500 text-sm">maya@learnmate.com</p>
              </div>
            </div>


        </div>
      </div>
    </section>
  );
};

export default TopProvider;
