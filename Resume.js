import React from 'react';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';

export default function Resume() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg">
      {/* Header */}
      <header className="border-b-4 border-blue-600 pb-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">SHASHANK K.C</h1>
        <h2 className="text-xl text-blue-600 font-semibold mb-3">Associate Software Engineer</h2>
        <div className="flex flex-wrap gap-4 text-sm text-gray-700">
          <div className="flex items-center gap-1">
            <MapPin size={16} />
            <span>Bengaluru, India</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone size={16} />
            <span>+91-7022917031</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail size={16} />
            <span>sg276278@gmail.com</span>
          </div>
          <div className="flex items-center gap-1">
            <Linkedin size={16} />
            <span>linkedin.com/in/shashankkc</span>
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      <section className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
          PROFESSIONAL SUMMARY
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          Results-driven Software Engineer with hands-on experience in full-stack development, specializing in C#/.NET and ReactJS. 
          Proven track record of delivering scalable application features through 3 internships involving Agile SDLC, REST API development, 
          and UI/UX integration. Strong programming foundation in Python, Java, and modern JavaScript frameworks. Demonstrated ability to 
          rapidly learn new technologies, collaborate across cross-functional teams, and deliver high-quality solutions under tight deadlines. 
          Actively building expertise in Microsoft technology stack to architect enterprise-grade applications.
        </p>
      </section>

      {/* Core Technical Skills */}
      <section className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
          CORE TECHNICAL SKILLS
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Frontend Development</h4>
            <p className="text-gray-700">HTML5, CSS3, JavaScript (ES6+), ReactJS, Responsive Design, DOM Manipulation</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Backend & Programming</h4>
            <p className="text-gray-700">C#, .NET, Python, Java, C++, REST APIs, Flask, JSON, OOP</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Tools & Platforms</h4>
            <p className="text-gray-700">Visual Studio, VS Code, Git/GitHub, Postman, SQL, Power BI</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Software Engineering</h4>
            <p className="text-gray-700">Agile/Scrum, SDLC, Unit Testing, Debugging, CI/CD, Cloud (AWS, Azure, GCP)</p>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
          PROFESSIONAL EXPERIENCE
        </h3>

        {/* Job 1 */}
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-bold text-gray-900">Software Engineering Intern</h4>
              <p className="text-sm text-gray-700">Rooman Technologies | Bengaluru, India</p>
            </div>
            <span className="text-sm text-gray-600 font-semibold">Sep 2024 – Mar 2025</span>
          </div>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Engineered full-stack application modules handling structured data processing, backend logic implementation, and seamless UI integration across multiple product features</li>
            <li>Developed REST API endpoints and data models in Python/Flask with architecture patterns directly transferable to C#/.NET MVC frameworks</li>
            <li>Architected reusable component library adopted across 3+ projects, reducing development time by 30% through modular design principles</li>
            <li>Implemented comprehensive unit testing and debugging workflows using Agile methodologies, achieving 95%+ code quality standards</li>
            <li>Created technical documentation for 10+ features covering architecture, workflows, and operational procedures for development teams</li>
          </ul>
        </div>

        {/* Job 2 */}
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-bold text-gray-900">Data Science Intern</h4>
              <p className="text-sm text-gray-700">TalentBrainy</p>
            </div>
            <span className="text-sm text-gray-600 font-semibold">May 2024 – Oct 2024</span>
          </div>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Designed and implemented data preprocessing pipelines in Python with emphasis on clean, modular coding patterns applicable to backend C#/.NET development</li>
            <li>Automated 5+ manual data preparation workflows, reducing processing time by 40% through optimized logic structures and reusable functions</li>
            <li>Collaborated with cross-functional teams using Agile ceremonies including daily stand-ups, sprint planning, and retrospectives</li>
            <li>Documented analysis methodologies, feature specifications, and implementation guides for knowledge transfer across engineering teams</li>
          </ul>
        </div>

        {/* Job 3 */}
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-bold text-gray-900">Software Development Intern</h4>
              <p className="text-sm text-gray-700">VTU Virtual Internship (Rooman Technologies) | Bengaluru, India</p>
            </div>
            <span className="text-sm text-gray-600 font-semibold">Oct 2023 – Nov 2023</span>
          </div>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Developed full-stack application modules using HTML/CSS/JavaScript frontend with integrated backend services and REST API endpoints</li>
            <li>Delivered 3 functional UI components with clean, maintainable code architecture supporting future ReactJS migration</li>
            <li>Executed complete SDLC phases including requirements analysis, implementation, testing, and deployment under tight 4-week timeline</li>
            <li>Utilized Git version control and Agile practices for collaborative development and code quality assurance</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
          TECHNICAL PROJECTS
        </h3>

        <div className="mb-3">
          <h4 className="font-semibold text-gray-900">ReactJS Task Manager Application | Personal Project</h4>
          <p className="text-xs text-gray-600 mb-1">ReactJS, JavaScript, HTML5, CSS3, localStorage API</p>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Architected responsive task management application using React hooks (useState, useEffect), component composition, and props drilling</li>
            <li>Implemented CRUD operations with localStorage persistence, task filtering by status, and React Router for multi-page navigation</li>
            <li>Designed modular component structure following React best practices for scalability and code reusability</li>
          </ul>
        </div>

        <div className="mb-3">
          <h4 className="font-semibold text-gray-900">Full-Stack ToDo List Manager | DevMinds</h4>
          <p className="text-xs text-gray-600 mb-1">HTML/CSS/JavaScript, Python Flask, REST APIs, SQL</p>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Engineered end-to-end task management system with responsive UI and RESTful backend architecture</li>
            <li>Developed Flask API endpoints for data persistence with SQL database integration and JSON request/response handling</li>
            <li>Applied complete SDLC methodology from requirements gathering through testing and production deployment</li>
          </ul>
        </div>

        <div className="mb-3">
          <h4 className="font-semibold text-gray-900">Real-Time Pose Detection & Correction System</h4>
          <p className="text-xs text-gray-600 mb-1">Python, OpenCV, Computer Vision</p>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Implemented modular real-time video processing pipeline with structured debugging and error handling protocols</li>
            <li>Optimized frame processing algorithms achieving 30+ FPS performance on standard hardware</li>
          </ul>
        </div>

        <div className="mb-3">
          <h4 className="font-semibold text-gray-900">Drug Discovery Using Quantum Machine Learning</h4>
          <p className="text-xs text-gray-600 mb-1">Qiskit, Pennylane, Python, Data Pipelines</p>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Built ETL data pipelines for quantum ML model inputs, processing structured molecular datasets</li>
            <li>Delivered comprehensive technical documentation and feature demonstrations for stakeholder presentations</li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
          EDUCATION
        </h3>
        <div className="mb-2">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-gray-900">Bachelor of Technology in Artificial Intelligence & Machine Learning</h4>
              <p className="text-sm text-gray-700">Rajarajeswari College of Engineering, Bengaluru</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-600">2025</p>
              <p className="text-sm text-gray-600">GPA: 7.0/10.0</p>
            </div>
          </div>
        </div>
        <div className="text-sm text-gray-700">
          <p><span className="font-semibold">Class XII (Computer Science):</span> 70% | <span className="font-semibold">Class X:</span> 87.04%</p>
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
          CERTIFICATIONS & TRAINING
        </h3>
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
          <ul className="list-disc ml-5 space-y-1">
            <li>Python Programming & Object-Oriented Design</li>
            <li>AngularJS Framework Development</li>
            <li>SQL & NoSQL Database Management</li>
            <li>Cloud Fundamentals: AWS, Azure, GCP</li>
          </ul>
          <ul className="list-disc ml-5 space-y-1">
            <li>Power BI Data Visualization & Analytics</li>
            <li>AI Prompt Engineering (Copilot, Gemini, Amazon Q)</li>
            <li>Advanced Robotics Engineering</li>
          </ul>
        </div>
      </section>

      {/* Additional Info */}
      <section>
        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
          KEY STRENGTHS
        </h3>
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
          <ul className="list-disc ml-5 space-y-1">
            <li>Strong algorithmic problem-solving and debugging capabilities</li>
            <li>Proven Agile/Scrum team collaboration experience</li>
          </ul>
          <ul className="list-disc ml-5 space-y-1">
            <li>Rapid technology adoption and self-learning mindset</li>
            <li>Excellent technical documentation and communication skills</li>
          </ul>
        </div>
      </section>
    </div>
  );
}