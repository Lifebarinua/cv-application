import "../styles/general.css";

export default function GeneralInfor({ generalInfor, setGeneralInfor, isPreview }) {

  function handleChange(e) {
    const { name, value } = e.target;

    setGeneralInfor({
      ...generalInfor,
      [name]: value,
    });
  }

  return (
    <div className="card">
      <h2>General Information</h2>

      {!isPreview ? (
        <>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={generalInfor.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={generalInfor.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={generalInfor.phone}
            onChange={handleChange}
          />
        </>
      ) : (
        <div className="preview-block">
          <h2>{generalInfor.name}</h2>
          <p>{generalInfor.email}</p>
          <p>{generalInfor.phone}</p>
        </div>
      )}
    </div>
  );
}
