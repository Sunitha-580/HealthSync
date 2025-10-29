import "../styles/HealthInfo.css";

function HealthInfo({ isEditing, profileData, handleChange }) {
  return (
    <div className="profile-form">
      <div className="form-group">
        <label>Blood Type</label>
        {isEditing ? (
          <select
            name="bloodType"
            value={profileData.bloodType}
            onChange={handleChange}
          >
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        ) : (
          <div className="readonly">{profileData.bloodType}</div>
        )}
      </div>

      <div className="form-group">
        <label>Height (cm)</label>
        {isEditing ? (
          <input
            type="number"
            name="height"
            value={profileData.height}
            onChange={handleChange}
          />
        ) : (
          <div className="readonly">{profileData.height} cm</div>
        )}
      </div>

      <div className="form-group">
        <label>Weight (kg)</label>
        {isEditing ? (
          <input
            type="number"
            name="weight"
            value={profileData.weight}
            onChange={handleChange}
          />
        ) : (
          <div className="readonly">{profileData.weight} kg</div>
        )}
      </div>
    </div>
  );
}

export default HealthInfo;
