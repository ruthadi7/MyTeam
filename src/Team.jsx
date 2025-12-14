import React from "react";
import MemberCard from "./MemberCard";

const Team = () => {
  const members = [
    {
      name: "Ruth Aynadis",
      role: "Frontend Developer",
      photo: "https://www.shareicon.net/data/512x512/2016/09/15/829471_user_512x512.png",
      bio: "Passionate about building clean UI and solving problems creatively.",
    },
    {
      name: "Abebe Abebaw",
      role: "Backend Engineer",
      photo: "https://static.vecteezy.com/system/resources/thumbnails/006/487/917/small/man-avatar-icon-free-vector.jpg",
      bio: "Loves designing scalable systems and optimizing performance.",
    },
    {
      name: "Kebedech Kebede",
      role: "UI/UX Designer",
      photo: "https://static.vecteezy.com/system/resources/previews/001/993/889/non_2x/beautiful-latin-woman-avatar-character-icon-free-vector.jpg",
      bio: "Creates intuitive user experiences with a focus on accessibility.",
    },
  ];

  return (
    <div style={styles.container}>
      {members.map((member, index) => (
        <MemberCard
          key={index}
          name={member.name}
          role={member.role}
          photo={member.photo}
          bio={member.bio}
        />
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: "40px",
  },
};

export default Team;