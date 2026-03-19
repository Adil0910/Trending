import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Infoseek</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built 10+ responsive and interactive web applications using React.js. Focused on creating clean, user-friendly UI/UX with modern design principles. Designed wireframes and prototypes using Figma and converted them into pixel-perfect interfaces. Optimized performance and ensured cross-browser compatibility for a smooth user experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mern Stack Developer</h4>
                <h5>Infoseek Software System</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
             Built 6+ full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js). Implemented secure authentication and authorization systems using JWT and role-based access control. Developed RESTful APIs and integrated them seamlessly with responsive frontend interfaces. Focused on data security, clean architecture, and delivering a smooth user experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>React Native / Expo App Developer</h4>
                <h5>Infoseek</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>Developed 2+ mobile applications using React Native (Expo).
Built responsive and user-friendly mobile UI/UX.
Integrated APIs and handled local storage (AsyncStorage).
Implemented navigation and optimized app performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
