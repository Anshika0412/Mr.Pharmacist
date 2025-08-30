import { faArrowDown} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Home() {
  return (
    //  Home Page 
  <div id="home" className=" w-full  md:w-[100%] md:h-[80vh] grid  md:grid-cols-2  font-quicksand mt-[90px]">
    <div className="order-2 md:order-1 z-[10] flex flex-col items-center py-6 md:pt-16 ">
      <div className="flex order-2 md:order-1 flex-col md:flex-row md:ml-12 md:gap-20 sm:pl-2 ">
        <p className="text-base md:text-xl mb-2"> <span  className="text-xl md:text-2xl font-semibold"> 2+</span > years of freelance experience</p>
        <p className="text-base md:text-xl mb-2 "> <span className="text-xl md:text-2xl font-semibold"> 100+ </span >creative solutions delivered</p>
      </div>
      <div className=" order-1 md:order-2 font-semibold  mb-6 md:mt-20  ">
        <h1 className="text-5xl z-[30] md:text-7xl lg:text-8xl  font-playwrite mb-2 tracking-widest dark:text-gray-200 ">ANUPAM</h1>
        <p className="text-xl md:text-2xl animate-pulse">Mr. Pharmacist</p>

        {/* <p className="text-6xl z-[30] md:text-7xl lg:text-[150px] lg:pl-80 font-playwrite mb-2">Anshika</p>
        <p className="text-2xl lg:pl-72 ">Frontend developer</p> */}
      </div>
      <div className='order-3 flex gap-1 mt-10 md:mt-20 mb-10 items-baseline text-base'>
        <p>Scroll down</p>
        <FontAwesomeIcon className='text-xs animate-bounce' icon={faArrowDown} />
    </div>
    </div>
    <div className="order-1 md:order-2 z-[5]   pt-2  ">
      <img className="object-cover w-[40vh] h-[40vh]  md:w-[70vh] md:h-[70vh] mt-6 rounded-full mx-auto dark:opacity-90" src="https://img.freepik.com/premium-vector/hand-drawn-flat-doctor-logo-white-background-generative-ai_899948-6590.jpg?w=2000" alt=""/> 
    </div>
    
  </div>
  )
}
