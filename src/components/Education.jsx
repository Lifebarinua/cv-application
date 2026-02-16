import "../styles/education.css";

export default function Education({ education, setEducation, isPreview }) {

  function handleChange(index, e) {
    const { name, value } = e.target;
    const updated = [...education];
    updated[index][name] = value;
    setEducation(updated);
  }

  function addEducation() {
    setEducation([...education, { school: "", degree: "", date: "" }]);
  }

  function removeEducation(indexToRemove) {
    setEducation(education.filter((_, index) => index !== indexToRemove));
  }

  return (
    <div className="card">
      <h2>Education Section</h2>

      {!isPreview ? (
        <>
          {education.map((edu, index) => (
            <div key={index} className="block">
              <input
                type="text"
                name="school"
                placeholder="School Name"
                value={edu.school}
                onChange={(e) => handleChange(index, e)}
              />

              <input
                type="text"
                name="degree"
                placeholder="Title of Study"
                value={edu.degree}
                onChange={(e) => handleChange(index, e)}
              />

              <input
                type="text"
                name="date"
                placeholder="Date of Study"
                value={edu.date}
                onChange={(e) => handleChange(index, e)}
              />

              {education.length > 1 && (
                <button type="button" onClick={() => removeEducation(index)}>
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addEducation}>
            Add Education
          </button>
        </>
      ) : (
        <div className="preview-block">
          {education.map((edu, i) => (
            <div key={i} className="preview-item">
              <strong>{edu.school}</strong> — {edu.degree} ({edu.date})
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
