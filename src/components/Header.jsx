import { faBars, faXmark, faGraduationCap, faAt, faStar} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'
import ToggleTheme from './ToggleTheme';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    

  return (
    <nav className='fixed top-0 z-[100] h-[90px] w-full flex  md:flex-row items-center justify-between font-quicksand px-8 py-4  bg-gradient-to-r from-green-100 via-gray-200 to-green-100 dark:from-gray-800 dark:via-green-900 dark:to-gray-800  transition-colors duration-700 ease-in-out'>
      <div className=' basis-[60%] flex gap-6  '>
            <img className='  h-[100%] w-10 rounded-full cursor-pointer '
                 src="https://img.freepik.com/premium-vector/mastering-doctor-vectors-art-physician-illustration_772298-28256.jpg" alt="myimage" />
        
          <div className='hidden md:flex gap-4 text-2xl font-medium  text-gray-700 '>
         
            {/* <a className='hover:font-semibold' href="#about">About</a> */}
            <a className='hover:font-semibold dark:text-gray-300' href="#services">Services</a>
            <a className='hover:font-semibold dark:text-gray-300' href="#education">Education</a>
            {/* <a className='hover:font-semibold' href="#projects">Projects</a> */}
            <a className='hover:font-semibold dark:text-gray-300' href="#contact">Contact</a>

          </div>
      </div>

      <div className='flex gap-4 items-center'>
         <div className=''>
          {/* <a  className='hidden md:block border-[3px] text-sm text-white  bg-green-800 rounded-xl p-2 font-bold hover:shadow-lg hover:bg-gray-800' href="./Resume_Anshika_.pdf" download="resumeAnshika">Download Resume</a> */}
          <ToggleTheme/>
         </div>
      
         <div>
            <FontAwesomeIcon  className="md:hidden font-bold text-3xl cursor-pointer" 
              icon={isOpen? faXmark : faBars } 
              onClick={()=>{setIsOpen(!isOpen)}}/>
          </div>
      </div>

     {isOpen && <div className='fixed md:hidden z-[70] inset-0 bg-gradient-to-r from-gray-100 via-green-100 to-gray-100 dark:from-gray-800 dark:via-green-900 dark:to-gray-800  transition-colors duration-700 ease-in-out'>
          
          <div className='fixed top-0 h-[90px] w-full px-8 py-[28px] flex justify-between items-center mb-20 bg-gradient-to-r from-green-200 to-gray-200 dark:from-gray-800 dark:via-green-900 dark:to-gray-800  transition-colors duration-700 ease-in-out'>
              <img className=' h-[42px] w-[40px] rounded-full cursor-pointer ' src="https://img.freepik.com/premium-vector/mastering-doctor-vectors-art-physician-illustration_772298-28256.jpg" alt="myimage" />     
              <div className='flex gap-4 items-center'>
                <ToggleTheme /> 

                <FontAwesomeIcon  className="md:hidden font-bold text-3xl cursor-pointer" 
                    icon={isOpen? faXmark : faBars } 
                    onClick={()=>{setIsOpen(!isOpen)}}/>
              </div>    
          </div>
          {/* <div
            className="pointer-events-none absolute inset-0 hidden dark:block
              bg-[repeating-linear-gradient(45deg,rgba(250,204,21,0.2),rgba(250,204,21,0.15)_2px,transparent_2px,transparent_8px)]
              mix-blend-overlay"
          /> */}
             
          <div className='flex flex-col justify-center items-start mt-36 pl-[8%] text-2xl  font-medium font-[Quicksand] transition-colors duration-700 ease-in-out '>

            {/* <div className='hover:shadow-lg flex items-center gap-2 w-[280px] mb-10 pl-2 border-2 border-gray-500  border-solid rounded-xl'>
              <FontAwesomeIcon className='text-xl text-gray-500' icon={faUser} />
               <a onClick={() => setIsOpen(false)} href="#">About</a>
            </div> */}

            {/* <div className='hover:shadow-lg flex items-center gap-2 w-[280px] mb-10 pl-2 border-2 border-gray-500  border-solid rounded-xl'>
              <FontAwesomeIcon className='text-xl text-gray-500' icon={faStar} />
              <a onClick={() => setIsOpen(false)} href="#skills">Skills</a>
            </div> */}

            <div className='hover:shadow-lg flex items-center gap-2 w-[280px] sm:w-[380px] mb-10 p-1 border-2 border-gray-500  border-solid rounded-xl dark:text-gray-300 dark:border-gray-400'>
              <FontAwesomeIcon className='text-xl text-gray-500 dark:text-green-300' icon={faGraduationCap} />
              <a onClick={() => setIsOpen(false)} href="#education">Education</a>
            </div>

            <div className='hover:shadow-lg flex items-center gap-2 w-[280px] sm:w-[380px] mb-10  p-1 border-2 border-gray-500  border-solid rounded-xl dark:text-gray-300 dark:border-gray-400'>
              <FontAwesomeIcon className='text-xl text-gray-500 dark:text-green-300' icon={faStar} />
              <a onClick={() => setIsOpen(false)} href="#services">Services</a>
            </div>
            
            {/* <div className='hover:shadow-lg flex items-center gap-2 w-[280px] mb-10 pl-2  border-2 border-gray-500  border-solid rounded-xl'>
              <FontAwesomeIcon className='text-xl text-gray-500' icon={faBolt} />
              <a onClick={() => setIsOpen(false)} href="#projects">Projects</a>
            </div> */}

            <div className='hover:shadow-lg flex items-center gap-2 w-[280px] sm:w-[380px] mb-10  p-1 border-2 border-gray-500  border-solid rounded-xl dark:text-gray-300 dark:border-gray-400'>
              <FontAwesomeIcon className='text-xl text-gray-500 dark:text-green-300' icon={faAt} />
              <a onClick={() => setIsOpen(false)} href="#contact">Contact</a>
            </div>
            
          </div>

          

         
      
      </div>}
         
    </nav>

   
  )
}
