import React from "react";

const MemberCard = ({ name, role, photo, bio }) => {
  return (
    <div style={styles.card}>
      <img src={photo} alt={name} style={styles.photo} />
      <h2>{name}</h2>
      <h4>{role}</h4>
      <p>{bio}</p>
    </div>
  );
};

const styles = {
  card: {
    width: "250px",
    padding: "16px",
    borderRadius: "10px",
    background: "#f5f5f5",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  photo: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
};

export default MemberCard;