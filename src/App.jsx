import "./styles/app.css";
import { useState } from "react";
import GeneralInfor from "./components/GeneralInfor.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";

export default function App() {
  // ---------- GLOBAL STATE ----------
  const [isPreview, setIsPreview] = useState(false);

  const [generalInfor, setGeneralInfor] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [education, setEducation] = useState([
    { school: "", degree: "", date: "" },
  ]);

  const [experience, setExperience] = useState([
    { company: "", position: "", responsibilities: "", from: "", to: "" },
  ]);

  return (
    <div className="app-container">
    <h1 className="app-title">CV Application</h1>

      {/* Preview Toggle */}
      <button
         className="preview-button"
        onClick={() => setIsPreview(!isPreview)}
      >
        {isPreview ? "Edit Mode" : "Preview Mode"}
      </button>

      {/* GENERAL INFOR */}
      <GeneralInfor
        generalInfor={generalInfor}
        setGeneralInfor={setGeneralInfor}
        isPreview={isPreview}
      />

      {/* EDUCATION */}
      <Education
        education={education}
        setEducation={setEducation}
        isPreview={isPreview}
      />

      {/* EXPERIENCE */}
      <Experience
        experience={experience}
        setExperience={setExperience}
        isPreview={isPreview}
      />
    </div>
  );
}

