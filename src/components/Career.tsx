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
                <h4>QA Test Engineer</h4>
                <h5>Aricon Software LLP</h5>
              </div>
              <h3>2023 - 2024</h3>
            </div>
            <p>
              Tested CRM workflows including geo-tracking, Sales Force Automation, and document management. Designed functional, regression, and user acceptance tests and collaborated with developers to resolve defects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>QA Tester</h4>
                <h5>Keywords Studios</h5>
              </div>
              <h3>FEB - NOV 2024</h3>
            </div>
            <p>
              Tested game features and an NFT web application, including crypto payments and MetaMask wallet integration. Designed test cases and worked with developers and product managers to investigate issues.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Software Development Engineer</h4>
                <h5>Anuvadini Foundation (AICTE)</h5>
              </div>
              <h3>NOV 2024 - PRESENT</h3>
            </div>
            <p>
              Developing multilingual IVR and conversational AI, hosting and training models, engineering prompts, and building speech pipelines, dashboards and native mobile applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
