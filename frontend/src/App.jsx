// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


// import { useState } from 'react';
// import './App.css';
// import {Route,BrowserRouter as Router,Routes} from 'react-router-dom';
// import LandingPage from './pages/landing';

// function App() {
//   return(
//     <>
//     <Router>
//       <Routes>
//         <Route path='/' element={<LandingPage/>}/>
//       </Routes>
//     </Router>
//     </>
//   );
// }

// export default App;


// import './App.css';
// import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// import LandingPage from './pages/landing';
// 

// import { AuthProvider } from './contexts/AuthContext';
// import VideoMeetComponent from './pages/VideoMeet';
// import HomeComponent from './pages/home';
// import History from './pages/history';

// function App() {
//   return (
//     <div className="App">

//       <Router>

        


//           <Routes>

//             <Route path='/' element={<LandingPage />} />

            {/* <Route path='/auth' element={<Authentication />} /> */}

           
          {/* </Routes>
        

      </Router>
    </div>
  );
}

export default App; */}


// import './App.css';
// import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// import LandingPage from './pages/landing';
// import Authentication from './pages/authentication';
// import { AuthProvider } from './contexts/AuthContext';
// import VideoMeetComponent from './pages/VideoMeet';
// import HomeComponent from './pages/home';
// import { History } from './pages/history';

// function App() {
//   return (
//     <div className="App">

//       <Router>

//         <AuthProvider>


//           <Routes>

//             <Route path='/' element={<LandingPage />} />

//             <Route path='/auth' element={<Authentication />} />

//             <Route path='/home's element={<HomeComponent />} />
//             <Route path='/history' element={<History />} />
//             <Route path='/:url' element={<VideoMeetComponent />} />
//           </Routes>
//         </AuthProvider>

//       </Router>
//     </div>
//   );
// }

// export default App;



import './App.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import LandingPage from './pages/landing';
import Authentication from './pages/authentication';
import { AuthProvider } from './contexts/AuthContext';
import VideoMeetComponent from './pages/VideoMeet';
import HomeComponent from './pages/home';
import  History  from './pages/history';

function App() {
  return (
    <div className="App">
      <Router>
        <AuthProvider>
          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/auth' element={<Authentication />} />
            <Route path='/home' element={<HomeComponent />} />
            <Route path='/history' element={<History />} />
            <Route path='/:url' element={<VideoMeetComponent />} />
          </Routes>
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;
