import React from "react";

function Booth({ company }) {
  return (
    <div className="booth">
      <h3>{company.name}</h3>
      <p>{company.description}</p>
      <button>Submit Resume</button>
      <button>Chat with Recruiter</button>
    </div>
  );
}

export default Booth;