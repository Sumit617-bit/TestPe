import { Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"


import TestPage from "./pages/TestPage";
import QuestionsStyle from "./components/AIQuestion/QuestionsStyle";
import DownloadFormate from "./components/download/DownloadFormate";
import DownloadPage from "./components/download/DownloadPage";
import About from "./pages/About";
import DownloadFile from "./components/download/DownloadFile";

import Result from "./components/AIQuestion/Result";
import PrivateRoute from "./components/PrivateRoute";
import Contact from "./pages/Contact";
import DownloadOrTestButton from "./components/download/DownloadOrTestButton";
import PrivateComp from "./components/PrivateComp";


function App() {


  return (
    <div className=" relative ">

      <PrivateComp>
     
        <Routes>
         
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
         
          </Routes>
         
          
          <Routes>
         
            <Route path="/testpage" element={<PrivateRoute><TestPage/></PrivateRoute>} />
            <Route path="/text_download_button" element={<PrivateRoute><DownloadOrTestButton /></PrivateRoute>} />
            <Route path="/result" element={<PrivateRoute><Result /></PrivateRoute>} />
            <Route path="/questions" element={<PrivateRoute><QuestionsStyle /></PrivateRoute>} />
            <Route path="/downloadformate" element={<PrivateRoute><DownloadFormate /></PrivateRoute>} />
            <Route path="/download" element={<PrivateRoute><DownloadFile /></PrivateRoute>} />
            <Route path="/downloadpage" element={<PrivateRoute><DownloadPage /></PrivateRoute>} />
       
            </Routes>
         

          
      </PrivateComp>

    </div>
  )
}

export default App;
