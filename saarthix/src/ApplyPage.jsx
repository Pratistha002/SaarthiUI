import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const applyData = [
  { id: 1, title: "Frontend Developer", type: "Job", paid: true, role: "Developer", company: "TechNova", location: "Remote" },
  { id: 2, title: "Marketing Intern", type: "Internship", paid: false, role: "Marketing", company: "Brandify", location: "Delhi" },
  { id: 3, title: "Data Analyst Intern", type: "Internship", paid: true, role: "Data Analyst", company: "InsightX", location: "Bangalore" },
  { id: 4, title: "Backend Developer", type: "Job", paid: true, role: "Developer", company: "CodeWorks", location: "Remote" },
  { id: 5, title: "HR Intern", type: "Internship", paid: false, role: "HR", company: "PeopleFirst", location: "Mumbai" },
  { id: 6, title: "UI/UX Designer", type: "Job", paid: true, role: "Designer", company: "Creatify", location: "Remote" },
  { id: 7, title: "AI Hackathon", type: "Hackathon", paid: true, role: "AI/ML", company: "OpenAI", location: "Online" },
  { id: 8, title: "Web Dev Hackathon", type: "Hackathon", paid: false, role: "Developer", company: "HackClub", location: "Online" },
];

const roles = ["All", "Developer", "Marketing", "Data Analyst", "HR", "Designer", "AI/ML"];
const types = ["All", "Job", "Internship", "Hackathon"];

const ApplyPage = () => {
  const [paidFilter, setPaidFilter] = React.useState("all");
  const [roleFilter, setRoleFilter] = React.useState("All");
  const [typeFilter, setTypeFilter] = React.useState("All");

  const filteredApply = applyData.filter(item => {
    const paidMatch = paidFilter === "all" || (paidFilter === "paid" ? item.paid : !item.paid);
    const roleMatch = roleFilter === "All" || item.role === roleFilter;
    const typeMatch = typeFilter === "All" || item.type === typeFilter;
    return paidMatch && roleMatch && typeMatch;
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e3f0ff 0%, #f8fbff 100%)",
      color: "#222",
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      <Navbar />
      <div style={{
        flex: 1,
        maxWidth: 1100,
        margin: "0 auto",
        textAlign: "center",
        paddingTop: 40,
        paddingBottom: 40,
        marginTop: 80, // Add space for navbar
      }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, letterSpacing: "-1px", textShadow: "0 2px 8px #e3f0ff" }}>Apply for Jobs, Internships & Hackathons</h1>
        <p style={{ fontSize: 20, color: "#2193b0", marginBottom: 32, fontWeight: 500 }}>
          Browse and apply for jobs, internships, and hackathons across different roles. Use the filters below to find paid/unpaid opportunities, specific roles, and types.
        </p>
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "32px",
          marginBottom: 40,
          flexWrap: "wrap",
        }}>
          <div>
            <label style={{ fontWeight: 700, marginRight: 8, color: "#b2e0ff" }}>Type:</label>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ padding: "10px 18px", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 700, marginRight: 8, color: "#b2e0ff" }}>Internship Type:</label>
            <select value={paidFilter} onChange={e => setPaidFilter(e.target.value)} style={{ padding: "10px 18px", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>
              <option value="all">All</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 700, marginRight: 8, color: "#b2e0ff" }}>Role:</label>
            <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={{ padding: "10px 18px", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "36px",
        }}>
          {filteredApply.length === 0 ? (
            <div style={{ gridColumn: "1/-1", color: "#888", fontSize: 20, fontWeight: 600 }}>No opportunities found for selected filters.</div>
          ) : (
            filteredApply.map(item => (
              <div key={item.id} style={{
                background: "#fff",
                borderRadius: 20,
                boxShadow: "0 4px 24px 0 rgba(31, 38, 135, 0.10)",
                padding: "32px 24px",
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                minHeight: 180,
                border: "1px solid #e3f0ff",
                transition: "box-shadow 0.2s",
              }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#2193b0" }}>{item.title}</div>
                <div style={{ fontSize: 16, color: "#6dd5ed", fontWeight: 600 }}>{item.type} • {item.paid ? "Paid" : "Unpaid"}</div>
                <div style={{ fontSize: 16, color: "#444" }}>Role: {item.role}</div>
                <div style={{ fontSize: 16, color: "#444" }}>Company: {item.company}</div>
                <div style={{ fontSize: 16, color: "#444" }}>Location: {item.location}</div>
                <button style={{
                  background: "linear-gradient(90deg, #6dd5ed 0%, #2193b0 100%)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "12px 26px",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                  marginTop: "auto",
                  boxShadow: "0 2px 8px 0 rgba(31, 38, 135, 0.10)",
                  transition: "background 0.2s",
                }}>Apply</button>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ApplyPage;
