import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";

export default function Education() {
  return (
    <div id="education" className=" font-quicksand text-center py-12 mt-[60px] md:py-12  md:mt-[50px] ">
      <h1 className="text-4xl md:text-5xl font-semibold mt-[50px]  mb-[8px] md:mb-[20px] tracking-widest">EDUCATION</h1>
      <div className="text-left flex flex-col md:flex-row flex-wrap justify-center items-center ">
        {/* masters */}
        <div className="w-90  sm:w-[80vw]  border-2 border-gray-500 rounded-2xl p-4 m-6 bg-gradient-to-br from-gray-100 via-green-200 to-gray-100  dark:border-gray-400 
         dark:from-bg-green-700 dark:to-bg-green-900 dark:bg-none  shadow-sm hover:shadow-lg hover:-translate-y-1 transition-colors duration-700 ease-in-out">
            <div className="flex gap-6  items-center mb-4  ">
              <FontAwesomeIcon className="text-4xl" icon={faGraduationCap} />
              <div>
                <p className="text-xl font-bold">Masters in Pharmacology</p>
                <p className="font-semibold"> Dev Bhoomi Uttarakhand University, Dehradun</p>
                <p className="text-xs">2023-2025</p>
              </div>
            </div>

             {/* <p className="my-2"> CGPA- 7.8</p> */}
              
            <div>
              <p className="text-justify tracking-wide ">Specialized in drug mechanisms, clinical pharmacology, and research methodology. Gained hands-on experience with laboratory techniques, experimental design, pharmacological data analysis, and animal handling in research projects. Currently pursuing research interests in drug safety, therapeutic efficacy, and novel treatment approaches.</p>
            </div>
        </div>

        {/* bachelors */}
        <div className="w-90 sm:w-[80vw]  border-2  border-gray-500 rounded-2xl p-4 mx-6 bg-gradient-to-br from-gray-100 via-green-200 to-gray-100 dark:border-gray-400  
        dark:from-bg-green-700 dark:to-bg-green-900 dark:bg-none shadow-sm hover:shadow-lg hover:-translate-y-1 transition-colors duration-700 ease-in-out">
            <div className="flex gap-6  items-center mb-4">
              <FontAwesomeIcon className="text-4xl" icon={faGraduationCap} />
              <div>
                <p className="text-xl font-bold">Bachelors in Pharmacy</p>
                <p className="font-semibold">Pt. Bhagvat Dyaal University, Rohtak</p>
                <p className="text-xs">2018-2022</p>
              </div>
            </div>
            
            {/* <p className="my-2"> CGPA- 7.0</p> */}
              
            <div>
              <p className="text-justify tracking-wide">Completed a strong foundation in pharmaceutical sciences including pharmaceutics, pharmacology, and medicinal chemistry. Participated in academic projects and training focused on drug formulation and patient care. Developed a keen interest in bridging research and clinical application.</p>
            </div>
        </div>
      </div>
    </div>
   
  )
}
