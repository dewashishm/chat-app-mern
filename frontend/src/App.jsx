import ChatPage from "./pages/ChatPage";
import { BrowserRouter, Routes, Route} from "react-router-dom"
import Login from "./pages/Login/Login";
import './App.css'
import { useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  
  return (
    <BrowserRouter>
      {/* <Routes> */}
        {!user ? (
        <Login setUser={setUser} />
      ) : (
        <ChatPage user={user} />
      )}
        {/* <Route path="/" element={<Login />} />
        <Route path="/" element={<ChatPage />} /> */}
      {/* </Routes> */}
    </BrowserRouter>
  );
}

export default App;
