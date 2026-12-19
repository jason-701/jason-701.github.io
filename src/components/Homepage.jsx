import React, { useState, useEffect, useRef } from "react";
import "./homepage.css";
import HorizontalScroll from "./HorizontalScroll";
import Lottie from "lottie-react";
import codingAnimation from "./coding2.json";
import Project from "./Project";
import Contact from "./Contact";
import { MdDownload } from "react-icons/md";
import { GoArrowDownRight } from "react-icons/go";
import { useNavigation } from "./useNavigation";

const Homepage = () => {
  const [showAboutTitle, setShowAboutTitle] = useState(false);
  const [showAboutContent, setShowAboutContent] = useState(false);
  const [showProject, setShowProject] = useState(false);
  const { handleAboutClick } = useNavigation();

  const projectRef = useRef(null);
  const aboutRef = useRef(null);

  const fullName = "I'm Jason.";
  const fullDescription =
    "Systems Validation Engineer at MaxLinear\nPassionate about AI, Embedded Systems, and Hardware";
  const descriptionLines = fullDescription.split("\n");
  // "Fresh Graduate from Nanyang Technological University\nMajor in Computer Engineering\nAI and Embedded Systems enthusiast\nLooking for full-time tech roles in Singapore!";

  // const handleContactClick = (e) => {
  //   e.preventDefault();
  //   const contactSection = document.getElementById("contact");
  //   if (contactSection) {
  //     contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
  //   }
  // };

  // About section intersection observer
  useEffect(() => {
    if (!aboutRef.current) return undefined;
    const currentAboutRef = aboutRef.current;
    let contentTimer;
    const aboutObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setShowAboutTitle(true);
          contentTimer = window.setTimeout(() => {
            setShowAboutContent(true);
          }, 200);
          aboutObserver.unobserve(currentAboutRef);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      },
    );
    aboutObserver.observe(currentAboutRef);
    return () => {
      window.clearTimeout(contentTimer);
      aboutObserver.disconnect();
    };
  }, []);

  // Project section intersection observer
  useEffect(() => {
    if (!projectRef.current) return undefined;

    const currentProjectRef = projectRef.current;

    const projectObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setShowProject(true);
          projectObserver.unobserve(currentProjectRef);
        }
      },
      {
        threshold: 0.125,
        rootMargin: "100px 0px 0px 0px",
      },
    );

    projectObserver.observe(currentProjectRef);

    return () => {
      projectObserver.disconnect();
    };
  }, []);

  // Scroll to the top when page refreshes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const aboutItems = [
    {
      content: (
        <div className="horizontalscroll-container">
          <div className="horizontalscroll-img maxlinear-img">
            <img
              src="./images/maxlinear.png"
              alt="MaxLinear"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="horizontalscroll-title">Current Role</div>
          <div className="horizontalscroll-text">
            <div>
              <strong>
                Systems Validation Engineer at MaxLinear Singapore
              </strong>{" "}
              <br />
              Responsible for system validation and test automation for
              networking SoC platforms, with a focus on peripheral interfaces
              as UART, SPI, and I²C.
            </div>
          </div>
        </div>
      ),
    },
    {
      content: (
        <div className="horizontalscroll-container">
          <div className="horizontalscroll-img">
            <img
              src="./images/grad.jpg"
              alt="NTU graduation"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="horizontalscroll-title">Education</div>
          <div className="horizontalscroll-text">
            <div>
              I graduated from <strong>Nanyang Technological University</strong>{" "}
              with a{" "}
              <strong>Bachelor of Engineering (Computer Engineering)</strong>,
              earning <strong>Honours (Distinction)</strong>.
            </div>
            <div>
              Before that, I completed the <strong>IB Diploma</strong> in{" "}
              <strong>ACS</strong>, where I scored <strong>43/45</strong>.
            </div>
          </div>
        </div>
      ),
    },
    {
      content: (
        <div className="horizontalscroll-container">
          <div className="horizontalscroll-img">
            <img
              src="./images/embedded-and-ai.png"
              alt="Embedded systems and AI"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="horizontalscroll-title">Expertise</div>
          <div className="horizontalscroll-text">
            My expertise is in <strong>hardware validation</strong> and{" "}
            <strong>embedded systems</strong>, including testing device
            interfaces and building automation for reliable hardware. I also
            explore <strong>AI</strong>, including RAG and model fine-tuning.
          </div>
        </div>
      ),
    },
    {
      content: (
        <div className="horizontalscroll-container">
          <div className="horizontalscroll-img">
            <img
              src="./images/chiayi.jpg"
              alt="Chiayi, Taiwan"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="horizontalscroll-title">Background</div>
          <div className="horizontalscroll-text">
            I was born in <strong>Chiayi, Taiwan</strong>, and grew up in
            Indonesia, where I went to school from primary through high school.
          </div>
        </div>
      ),
    },
    // {
    //   content: (
    //     <div className="horizontalscroll-container">
    //       <div className="horizontalscroll-img">
    //         <img
    //           src="./images/badminton.jpg"
    //           className="img-fill"
    //           alt="badminton"
    //           loading="lazy"
    //           decoding="async"
    //         />
    //       </div>
    //       <div className="horizontalscroll-title">Badminton</div>
    //       <div className="horizontalscroll-text">
    //         <div>
    //           When I'm not doing tech stuff, I'm chasing shuttles on court. And
    //           when I'm not, I'm probably watching someone else do it better.
    //         </div>
    //       </div>
    //     </div>
    //   ),
    // },
    {
      images: [
        "./images/gaia.JPG",
        "./images/cat.JPG",
        "./images/castle.JPG",
        "./images/biker.JPG",
        "./images/chinatown.JPG",
      ],
      alt: "my pictures",
      content: (
        <div className="horizontalscroll-container">
          <div className="horizontalscroll-title">Photography</div>
          <div className="horizontalscroll-text">
            <div>
              After finding an ancient DSLR in my grandparent's house, I fell
              down the rabbit hole of photography. Here's some of my favorite
              shots from 2025.
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="home" id="homepage">
      <Lottie
        animationData={codingAnimation}
        loop={true}
        className="animation"
        aria-hidden="true"
      />
      <h1 className="home-name">{fullName}</h1>
      <p className="home-description">
        {descriptionLines.map((line, index) => (
          <span key={index} className={`desc-line-${index}`}>
            {line}
            {index < descriptionLines.length - 1 && <br />}
          </span>
        ))}
      </p>
      <div className="home-buttons-wrapper">
        <div className="home-buttons">
          <MdDownload size={20} style={{ color: "white" }} />
          <a
            href="./resume/RESUME_Jason Chang Chieh Hsiang (NTU).pdf"
            download="RESUME_Jason Chang Chieh Hsiang (NTU)"
            className="resume-button"
          >
            Download CV
          </a>
        </div>
        <div className="read-on-button-wrapper">
          <button className="read-on-button" onClick={handleAboutClick}>
            View More
            <GoArrowDownRight size={20} />
          </button>
        </div>
      </div>

      <div ref={aboutRef} id="about">
        <div
          className={`about-container ${
            showAboutTitle ? "about-fade-in" : "about-fade-hidden"
          }`}
        >
          <div className="about-line"></div>
          <span className="about">ABOUT ME</span>
          <div className="about-line"></div>
        </div>

        <div
          className={`about-content ${
            showAboutContent ? "about-fade-in" : "about-fade-hidden"
          }`}
        >
          <div className="horizontalscroll-wrapping-container">
            <HorizontalScroll items={aboutItems} />
          </div>
        </div>
      </div>

      <div ref={projectRef} id="project" className="project-background">
        <div
          className={`project-content ${
            showProject ? "fade-in" : "fade-hidden"
          }`}
        >
          <Project />
        </div>
      </div>
      <div id="contact">
        <div>
          <Contact />
        </div>
      </div>
    </section>
  );
};

export default Homepage;
