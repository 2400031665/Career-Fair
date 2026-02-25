import React from "react";
import Booth from "../components/Booth";
import ResumeUpload from "../components/ResumeUpload";
import Chat from "../components/Chat";

const companies = [
  { name: "TechCorp", description: "Innovative software solutions." },
  { name: "HealthPlus", description: "Healthcare and biotech careers." },
  { name: "EduWorld", description: "Opportunities in education and training." }
];

function Fair() {
  return (
    <div>
      <h2>Career Fair Booths</h2>
      {companies.map((c, i) => (
        <Booth key={i} company={c} />
      ))}
      <ResumeUpload />
      <Chat />
    </div>
  );
}

export default Fair;