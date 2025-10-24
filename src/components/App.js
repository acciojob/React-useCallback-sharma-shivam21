import React, { useState, useCallback } from "react";
import SkillList from "./Skills";

function UseCallbackComp() {
  const [skills, setSkills] = useState(["HTML", "CSS", "JavaScript", "React"]);
  const [newSkill, setNewSkill] = useState("");

  const addSkill = useCallback(() => {
    if (newSkill.trim() === "" || skills.includes(newSkill)) return;
    setSkills([...skills, newSkill]);
    setNewSkill("");
  }, [newSkill, skills]);

  const deleteSkill = useCallback((skillToDelete) => {
    setSkills(skills.filter(skill => skill !== skillToDelete));
  }, [skills]);

  return (
    <div>
      <h2 id="heading">useCallback Demo - Skills</h2>
      <input
        id="skill-input"
        type="text"
        value={newSkill}
        onChange={(e) => setNewSkill(e.target.value)}
        placeholder="Enter a skill"
      />
      <button id="skill-add-btn" onClick={addSkill}>Add Skill</button>

      <SkillList skills={skills} deleteSkill={deleteSkill} />
    </div>
  );
}

export default UseCallbackComp;
