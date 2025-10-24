import React from "react";

function SkillList({ skills, deleteSkill }) {
  return (
    <ul>
      {skills.map((skill, idx) => (
        <li
          key={idx}
          id={`skill-number-${idx}`}
          onClick={() => deleteSkill(skill)}
          style={{ cursor: "pointer", listStyle: "none", margin: "5px 0" }}
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}

export default React.memo(SkillList);
