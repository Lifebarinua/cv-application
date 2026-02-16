import "../styles/experience.css";

export default function Experience({ experience, setExperience, isPreview }) {

  function handleChange(index, e) {
    const { name, value } = e.target;

    const updatedExperience = [...experience];
    updatedExperience[index][name] = value;

    setExperience(updatedExperience);
  }

  function addExperience() {
    setExperience([
      ...experience,
      {
        company: "",
        position: "",
        responsibilities: "",
        from: "",
        to: "",
      },
    ]);
  }

  function removeExperience(indexToRemove) {
    const filteredExperience = experience.filter(
      (_, index) => index !== indexToRemove
    );

    setExperience(filteredExperience);
  }

  return (
    <div className="card">
      <h2>Experience Section</h2>

      {!isPreview ? (
        <>
          {experience.map((exp, index) => (
            <div key={index} className="block">
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={exp.company}
                onChange={(e) => handleChange(index, e)}
              />

              <input
                type="text"
                name="position"
                placeholder="Position Title"
                value={exp.position}
                onChange={(e) => handleChange(index, e)}
              />

              <textarea
                name="responsibilities"
                placeholder="Main Responsibilities"
                value={exp.responsibilities}
                onChange={(e) => handleChange(index, e)}
              />

              <input
                type="text"
                name="from"
                placeholder="From (Date)"
                value={exp.from}
                onChange={(e) => handleChange(index, e)}
              />

              <input
                type="text"
                name="to"
                placeholder="To (Date)"
                value={exp.to}
                onChange={(e) => handleChange(index, e)}
              />

              {experience.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeExperience(index)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addExperience}>
            Add Experience
          </button>
        </>
      ) : (
        <div className="preview-block">
          {experience.map((exp, i) => (
            <div key={i} className="preview-item">
              <strong>{exp.company}</strong> — {exp.position}
              <p>{exp.responsibilities}</p>
              <small>{exp.from} - {exp.to}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
