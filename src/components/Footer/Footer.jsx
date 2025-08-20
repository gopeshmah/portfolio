import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa";



const Footer = () => {

  const handleScroll=(sectionId)=>{
    const section=document.getElementById(sectionId);
    if(section){
      section.scrollIntoView({behavior:"smooth"})

    }
  }
  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="conatiner mx-auto text-center">
        <h2 className="text-xl font-semibold text-purple-500">
          Gopesh Mahajan
        </h2>
        {/**navigation links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item,index)=>(

            <button
            key={index}
            onClick={()=>handleScroll(item.id)}
            className="hover:text-purple-500 text-sm sm:text-base my-1"
            >{item.name}</button>
          ))}
        </nav>

        {/**social media icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            {icon: <FaLinkedin/>,link:"https://www.linkedin.com/public-profile/settings"},
            {icon:<FaInstagramSquare/> ,link:"https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=sx2iikr"  },
            {icon:<BsTwitterX/> ,link:"https://youtube.com/@gopeshmahajan5199?si=88yG1nj8GmA4aXP_"  },
            {icon:<FaYoutube/> ,link:""  }
          ].map((item,index)=>(

            <a 
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >{item.icon}</a>
          ))}
        </div>
        {/**copywrite text */}
        <p className="text-sm text-gray-400 mt-6">
          2025 Gopesh Mahajan.All rights reserved
        </p>
      </div>
    </footer>
  );
};
export default Footer;
