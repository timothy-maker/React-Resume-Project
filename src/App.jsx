import { useState } from 'react';

function App() {
  // Your own content
  const contactInfo = {
    address: "363 MANIAGO ST. PARIAN POB. MEXICO PAMPANGA",
    phone: "09776341534",
    email: "ltpaquino.student@ua.edu.ph",
  };

  const profile = `Experienced leader with strong background in guiding teams,
  managing complex projects, and achieving strategic objectives. Excel in developing efficient processes, ensuring high standards, and aligning efforts with organizational goals. Known for collaborative approach and commitment to excellence.`;

  const education = [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "University of the Assumption",
      location: "Parian Mexico, Pampanga",
    },
  ];

  const experience = [
    {
      title: "Data Scientist",
      company: "Analytics PH Solutions",
      location: "Parian Mexico, Pampanga, Philippines",
      period: "2022 - Current",
      responsibilities: [
        "Developed predictive models using machine learning algorithms to forecast sales trends, improving forecast accuracy by 25%.",
        "Cleaned, processed, and analyzed large datasets from various sources to extract actionable insights.",
        "Created interactive dashboards and data visualizations using Tableau and Power BI for executive reporting.",
        "Collaborated with cross-functional teams to identify business challenges and provide data-driven solutions.",
      ],
    },
    {
      title: "Technical Writer",
      company: "Code-Clarity Tech",
      location: "Parian Mexico, Pampanga, Philippines",
      period: "2021 - 2024",
      responsibilities: [
        "Wrote, edited, and maintained comprehensive technical documentation, including API guides, user manuals, and release notes.",
        "Collaborated with engineers and product managers to ensure accuracy and clarity of technical information.",
        "Simplified complex technical concepts into easy-to-understand content for both technical and non-technical audiences.",
        "Managed the documentation lifecycle and publishing process using tools like Confluence and Git.",
      ],
    },
  ];

  const skills = [
    "Proficiency in languages like Python, JavaScript, Java, C++, or SQL. This is fundamental for software development, data analysis, and web development.",
    "Knowledge of platforms like Amazon Web Services (AWS), Microsoft Azure, or Google Cloud Platform (GCP). This is crucial for managing and deploying",
    "The ability to extract insights from data using tools like Tableau or Power BI, and techniques involving statistical analysis and machine learning.",
    "Skills in protecting computer systems and networks from theft, damage, or unauthorized access. This includes ethical hacking and network security.",
  ];

  // Components
  const Sidebar = () => (
    <div className="sidebar">
      <div className="photo-container">
        {/*
          HOW TO ADD YOUR PHOTO:
          1. Add your image (e.g., 'my-photo.jpg') to the 'public' folder of your React project.
          2. Replace the 'src' value below with the path to your image, like '/my-photo.jpg'.
        */}
        <img
          src="public/my-photo.png"
          alt="Laurendeyn Aquino"
          className="photo"
        />
      </div>
      <h2 className="name">Laurendeyn Timothy Aquino</h2>
      <h3 className="title">A results-driven leader skilled in team management, project execution, and strategic planning.</h3>
      <div className="section">
        <h4>Contact</h4>
        <p><strong>Address:</strong> {contactInfo.address}</p>
        <p><strong>Phone:</strong> {contactInfo.phone}</p>
        <p><strong>E-mail:</strong> {contactInfo.email}</p>
      </div>
      <div className="section">
        <h4>Skills</h4>
        <ul>
          {skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  const MainContent = () => (
    <div className="main">
      <section>
        <h2>Education</h2>
        {education.map((edu, index) => (
          <div key={index} className="education-item">
            <p className="degree">{edu.degree}</p>
            <p className="school">{edu.school} - {edu.location}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Experience</h2>
        {experience.map((job, index) => (
          <div key={index} className="job">
            <h3 className="job-title">{job.title}</h3>
            <p className="company">{job.company} - {job.period}</p>
            {job.responsibilities && (
              <ul>
                {job.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            )}
            {job.location && <p className="location">{job.location}</p>}
          </div>
        ))}
      </section>
    </div>
  );

  return (
    <div className="container">
      <Sidebar />
      <MainContent />
      <style jsx>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
        }
        .container {
          display: flex;
          font-family: 'Helvetica Neue', Arial, sans-serif;
          max-width: 1050px;
          margin: 30px auto;
          box-shadow: 0 0 15px rgba(0,0,0,0.1);
          border-radius: 8px;
          overflow: hidden;
        }
        .sidebar {
          background-color: #2c3e50; /* Darker, more modern blue */
          color: white;
          padding: 25px;
          width: 300px;
        }
        .photo-container {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }
        .photo {
          width: 400px;
          height: 250px;
          border-radius: 50%;
          border: 4px solid #3498db; /* Blue accent border */
          object-fit: cover; /* This ensures your photo isn't stretched */
        }
        .name {
          font-size: 28px;
          font-weight: bold;
          text-align: center;
          margin: 10px 0 5px 0;
        }
        .title {
          font-size: 14px;
          text-align: center;
          font-style: italic;
          color: #bdc3c7; /* Lighter text color */
          margin-top: 5px;
        }
        .section {
          margin-top: 25px;
        }
        h4 {
          margin-bottom: 10px;
          font-size: 16px;
          border-bottom: 2px solid #3498db;
          padding-bottom: 5px;
        }
        .main {
          padding: 25px;
          flex: 1;
          background-color: #ffffff;
        }
        h2 {
          font-size: 20px;
          color: #2c3e50;
          border-bottom: 2px solid #2c3e50;
          padding-bottom: 5px;
          margin-bottom: 15px;
        }
        .education-item {
          margin-bottom: 15px;
          color: #000;
        }
        .degree {
          font-weight: bold;
          font-size: 16px;
        }
        .school {
          font-style: italic;
          color: #555;
        }
        .job {
          margin-bottom: 25px;
        }
        .job-title {
          font-weight: bold;
          margin: 0;
          font-size: 18px;
          color: #063b5eff;
        }
        .company {
          font-size: 14px;
          margin: 2px 0 10px 0;
          font-weight: bold;
          color: #7f8c8d;
        }
        .location {
          font-size: 14px;
          font-style: italic;
          color: #7f8c8d;
          margin-top: -5px;
          margin-bottom: 10px;
        }
        ul {
          padding-left: 20px;
        }
        li {
          margin-bottom: 8px;
          line-height: 1.4;
          color: #241c1cff;
        }
      `}</style>
    </div>
  );
}

export default App;

