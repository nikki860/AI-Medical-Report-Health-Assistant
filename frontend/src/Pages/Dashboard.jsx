import UploadReport from "../components/UploadReport";
import ChatBot from "../components/ChatBot";

function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>🩺 AI Medical Report Assistant</h2>
      <UploadReport />
      <hr />
      <ChatBot />
    </div>
  );
}

export default Dashboard;
