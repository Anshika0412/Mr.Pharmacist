import { faInstagram , faLinkedin ,faTelegram } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useForm, ValidationError } from '@formspree/react';

export default function Contact() {
  const [state, handleSubmit] = useForm("mldwjzyg");

  if (state.succeeded) {
    return <p className="text-green-600 text-center my-[70px] text-2xl ">Thanks for your message!</p>;
  }

  return (
   
      // <div id="contact" className='h-[80vh] flex flex-col  items-center mt-[-10px] mb-[80px]'>
      //   <h1 className="text-5xl font-semibold mt-[50px] mb-[50px]">Get In Touch!</h1>
      //   <div className=" h-[50vh] w-[88vw] sm:w-[80vw] md-[97vw] font-quicksand text-center p-10   flex flex-col gap-2 border-2 rounded-2xl bg-gradient-to-br from-gray-100 via-green-200 to-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
      //     <p className='text-4xl font-bold'>Got a Vision? Let's Bring It to Life!</p>
      //     <p className='font-medium'>I'm always excited to collabrate on new and innovative projects. Whether you are starting from scratch or refining an existing idea </p>
      //     <div className='my-6'>
      //       <a href="https://www.linkedin.com/in/anshika-bizlan"> <FontAwesomeIcon className=" font-bold text-3xl text-purple-900 hover:text-blue-800 cursor-pointer" icon={faLinkedin}/>  </a>
      //       <a href="http://www.github.com/Anshika0412"> <FontAwesomeIcon className=" font-bold text-3xl text-purple-900 hover:text-red-600 cursor-pointer" icon={faEnvelope}/>  </a>
      //       <a href=""> <FontAwesomeIcon className=" font-bold text-3xl text-purple-900 hover:text-pink-600 cursor-pointer" icon={faInstagram}/>  </a>
      //       <a href="http://www.github.com/Anshika0412"> <FontAwesomeIcon className=" font-bold text-3xl text-purple-900 hover:text-blue-500 cursor-pointer" icon={faTelegram}/>  </a>
      //     </div>
      //   </div>
      // </div>

      <div id="contact" className='  flex flex-col mt-[100px] mb-[120px] md:mb-[100px] md:mt-[85px] '>
         <h1 className=' text-4xl md:text-5xl font-semibold mb-[60px] tracking-widest text-center'>CONTACT ME</h1>
         <div className='flex h-[90%] w-[100%] mx-[auto flex-col md:justify-evenly md:flex-row '>
          <div className='flex gap-1 mx-auto'>
              <div className='flex flex-col justify-start '>
              <h1 className='text-3xl  lg:text-5xl font-bold'>Anupam</h1>
              <h2 className=' text-xs  lg:text-xl '>Mr. Pharmacist</h2>
              <div className='md:mt-8 flex  my-2 font-bold text-2xl md:text-3xl text-purple-900 dark:text-purple-400'>
              <a href="#"> <FontAwesomeIcon className=" hover:text-blue-800 cursor-pointer" icon={faLinkedin}/>  </a>
              <a href="#"> <FontAwesomeIcon className="   hover:text-pink-600 cursor-pointer" icon={faInstagram}/>  </a>
              <a href="https://t.me/Mr_pharmacist131825"> <FontAwesomeIcon className="hover:text-blue-500 cursor-pointer" icon={faTelegram}/>  </a>
            </div>
              </div>
              <div className='flex flex-col ml-8 md:ml-10 text-sm  lg:text-xl'>
                  <div className='flex  gap-2 md:gap-4  font-medium items-center  m-1'>
                    <FontAwesomeIcon icon={faEnvelope} />
                    <h3>anupampharm25@gmail.com</h3>
                  </div>
                  <div className='flex gap-2 md:gap-4 font-medium items-center  m-1'>
                    <FontAwesomeIcon icon={faPhone} />
                    <h3 className='text-blue-400'>00000-00000</h3>
                  </div>
              </div> 
          </div>
          <form onSubmit={handleSubmit}
             className='flex flex-col gap-4 items-start mx-auto mt-8  dark:text-gray-800 md:mt-0'>
                <input className="h-10 w-80 lg:w-96 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" type="text" name="name" id="name" placeholder='Your Name' />
                <ValidationError prefix="name" field="name" errors={state.errors} />
                <input className="h-10 w-80 lg:w-96 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" type="email" name="email" id="email" placeholder='Your Email' />
                <ValidationError prefix="email" field="email" errors={state.errors} />
                <input className="h-10 w-80 lg:w-96 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" type="text" name="subject" id="subject" placeholder='Subject' />
                <ValidationError prefix="subject" field="subject" errors={state.errors} />
                <textarea className="h-32 w-80 lg:w-96 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"  name="message" id="message" placeholder='Message' />
                <ValidationError prefix="Message" field="message" errors={state.errors} />
                <button className='h-12 w-40 border-2 rounded-xl mx-20 md:mx-28 p-2 bg-green-500 dark:bg-green-700 dark:border-gray-300 text-white hover:bg-green-600 dark:hover:bg-green-500' type="submit">Send Message</button>
          </form>
        </div> 
      </div>
        
      
  )
}
