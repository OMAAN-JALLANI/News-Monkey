import Navbar from './Components/Navbar';
import News from './Components/News.js';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';

const App = (props) => {
  const [progress, setProgress] = useState(0);
  

  return (
    <div style={{  backgroundColor :  "rgb(255, 255, 255)" , marginTop: "-5px" }}>
      <Router >
        <Navbar/>
        <LoadingBar
          height={3}
          color='black'
          progress={progress}
        />
        <Routes>
          <Route exact path="/" element={<News setprogress={setProgress} key={1} category="General" />} />
          <Route exact path="/business" element={<News  setprogress={setProgress} key={2} category="Business" />} />
          <Route exact path="/entertainment" element={<News  setprogress={setProgress} key={3} category="Entertainment" />} />
          <Route exact path="/general" element={<News  setprogress={setProgress} key={4} category="General" />} />
          <Route exact path="/health" element={<News setprogress={setProgress} key={5} category="Health" />} />
          <Route exact path="/science" element={<News  setprogress={setProgress} key={6} category="Science" />} />
          <Route exact path="/sports" element={<News setprogress={setProgress}  key={7} category="Sports" />} />
          <Route exact path="/technology" element={<News  setprogress={setProgress} key={8} category="Technology" />} />
          <Route exact path="/music" element={<News setprogress={setProgress}  key={9} category="music" />} />
          <Route exact path="/nation" element={<News  setprogress={setProgress} key={10} category="Nation" />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;

