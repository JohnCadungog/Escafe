function InfoItem({ icon, label, value }) {
  return (
    <div className="info-item">
      <span className="material-symbols-outlined info-item__icon">{icon}</span>
      <div>
        <p className="info-item__label">{label}</p>
        <p className="info-item__value">
          {value.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

export default InfoItem;
