import { useContext, useState } from "react";
import "./App.css";
import va from "./assets/ai.gif";
import { CiMicrophoneOn } from "react-icons/ci";
import { IoMdRefresh } from "react-icons/io";
import { FiSettings } from "react-icons/fi"; // Import settings icon
import { DataContext } from "./context/UserContext";
import speakImage from "./assets/speak.gif";
import aigif from "./assets/aiVoice.gif";
import Footer from "./components/Footer";

function App() {
  const [showSettings, setShowSettings] = useState(false);
  const {
    startRecognition,
    speaking,
    prompt,
    response,
    setResponse,
  } = useContext(DataContext);

  return (
    <div className="main">
      {/* Settings & Refresh Section */}


      <div className="top-right">
        <button className="refresh-button" onClick={() => window.location.reload()}>
          <IoMdRefresh />
        </button>
        <button className="settings-button" onClick={() => setShowSettings(!showSettings)}>
          <FiSettings />
        </button>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="settings-modal">
          <h3>How to Use jarvis AI</h3>
          <ul>
            <li>Click the &quot;Click Here&quot; button to start voice recognition.</li>
            <li>jarvis will listen and respond based on your query.</li>
            <li>If the AI doesn&apos;t respond, please refresh the page.</li>
          </ul>
        </div>
      )}

      <img src={va} alt="jarvis main" id="sh" />
      <span>I am jarvis, your personal AI assistant</span>

      {!speaking ? (
        <div className="button-container">
          <button
            className="click-button"
            onClick={() => { // The startRecognition function from context already handles the checks and state updates.
              startRecognition();
              setResponse(false); // Ensure response state is reset when starting new recognition
            }}
          >
            Click Here <CiMicrophoneOn />
          </button>
        </div>
      ) : (
        <div className="response">
          <div className="gif-container">
            {!response && prompt === "Listening..." ? (
              <img src={speakImage} alt="speak spinner" id="speak" />
            ) : (
              <img src={aigif} alt="AI gif" id="aigif" />
            )}
          </div>
          <p className="prompt-text">{prompt}</p>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default App;
