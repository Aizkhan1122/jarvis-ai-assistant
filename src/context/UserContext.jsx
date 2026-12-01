import { createContext, useState, useEffect, useCallback, useRef } from "react";
import PropTypes from "prop-types";
import run from "../gemini";

export const DataContext = createContext();

function UserContext({ children }) {
  const [speaking, setSpeaking] = useState(false);
  const [prompt, setPrompt] = useState("Ready for your command...");
  const [response, setResponse] = useState(false);

  const speak = useCallback((text) => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    // Cancel any ongoing speech to prevent overlapping
    synth.cancel();

    setSpeaking(true);
    const text_speak = new SpeechSynthesisUtterance(text);
    text_speak.volume = 1;
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.lang = "en-US";

    text_speak.onend = () => {
      setSpeaking(false);
    };

    synth.speak(text_speak);
  }, []);

  const aiResponse = useCallback(async (promptText) => {
    try {
      setResponse(false); // Show thinking state

      if (!import.meta.env.VITE_GOOGLE_API_KEY) {
        throw new Error("API Key Missing");
      }

      const text = await run(promptText);

      const newText = String(text || "")
        .replace(/\*\*/g, "")
        .replace(/\*/g, "")
        .replace(/google/gi, "Jarvis")
        .trim();

      setPrompt(newText);
      setResponse(true);
      speak(newText);
    } catch (error) {
      console.error("Detailed AI Error:", error);
      let errorMsg = "I'm having trouble connecting to my brain right now.";

      if (error.message === "API Key Missing") {
        errorMsg = "API Key is missing! Please check your .env file and restart the server.";
      } else if (error.toString().includes("429") || error.toString().includes("quota")) {
        // Handle Quota exceeded or Limit 0
        errorMsg = "I've reached my free limit for now. Please wait a minute or check your quota in Google AI Studio.";
      } else if (error.toString().includes("401") || error.toString().includes("403")) {
        errorMsg = "Your API Key is invalid or has expired. Please check Google AI Studio.";
      }

      setPrompt(errorMsg);
      setResponse(true);
      speak(errorMsg);
    }
  }, [speak]);

  const takeCommand = useCallback((command) => {
    const cmd = command.toLowerCase().replace(/[.,?!]/g, "").trim();
    console.log("Jarvis normalized command:", cmd);

    if (!cmd) return;

    // Define local commands to save API quota
    const localCommands = [
      {
        match: () => cmd === "jarvis" || cmd.startsWith("hi") || cmd.startsWith("hello") || cmd.startsWith("hey"),
        action: () => "Hello! I am Jarvis. How can I assist you today?"
      },
      {
        match: () => cmd.includes("who created you") || cmd.includes("who is your creator"),
        action: () => "I was created by Syed Aziz khan, a talented developer."
      },
      {
        match: () => cmd.includes("how are you"),
        action: () => "I am doing great, thank you for asking! How can I help you today?"
      },
      {
        match: () => cmd.includes("open youtube"),
        action: () => { window.open("https://www.youtube.com", "_blank"); return "Opening YouTube"; }
      },
      {
        match: () => cmd.includes("open google"),
        action: () => { window.open("https://www.google.com", "_blank"); return "Opening Google"; }
      },
      {
        match: () => cmd.includes("open instagram"),
        action: () => { window.open("https://www.instagram.com", "_blank"); return "Opening Instagram"; }
      },
      {
        match: () => cmd.includes("open linkedin"),
        action: () => { window.open("https://www.linkedin.com", "_blank"); return "Opening LinkedIn"; }
      },
      {
        match: () => cmd.includes("open whatsapp"),
        action: () => { window.open("https://web.whatsapp.com", "_blank"); return "Opening WhatsApp"; }
      },
      {
        match: () => cmd.includes("today's date") || cmd.includes("the date"),
        action: () => `Today's date is ${new Date().toLocaleDateString()}`
      },
      {
        match: () => cmd.includes("the time"),
        action: () => `The current time is ${new Date().toLocaleTimeString()}`
      }
    ];

    // Find a matching local command
    const matchedCommand = localCommands.find(c => c.match());

    if (matchedCommand) {
      const responseText = matchedCommand.action();
      if (responseText) {
        setPrompt(responseText);
        setResponse(true);
        speak(responseText);
      }
      return;
    }

    // If no local command matched, use AI
    setPrompt("Thinking...");
    aiResponse(cmd);
  }, [aiResponse, speak]);

  const recognitionRef = useRef(null);

  const startRecognition = useCallback(() => {
    if (recognitionRef.current && !speaking) {
      try {
        recognitionRef.current.start();
        setSpeaking(true);
        setPrompt("Listening...");
        setResponse(false);
      } catch (error) {
        console.error("Speech recognition start error:", error);
        setSpeaking(false);
        setPrompt("Microphone access failed.");
      }
    }
  }, [speaking]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.error("Speech Recognition is not supported on this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (e) => {
      const transcript = e.results[e.resultIndex][0].transcript;
      console.log("Raw Transcript:", transcript);
      setPrompt(transcript);
      takeCommand(transcript.toLowerCase());
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setSpeaking(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [takeCommand]);

  const value = {
    recognition: recognitionRef.current,
    startRecognition,
    speaking,
    setSpeaking,
    prompt,
    setPrompt,
    response,
    setResponse,
  };

  return (
    <DataContext.Provider value={value}>{children}</DataContext.Provider>
  );
}

UserContext.propTypes = {
  children: PropTypes.node.isRequired,
};

export default UserContext;
