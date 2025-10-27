// import React from 'react';
// import Sidebar from "./components/Sidebar";
// import App from "./App"; // Rename this to avoid confusion
// import './index.css';
// import Header from './components/Header';
// import SidebarLayout from './components/Sidebar';
// const Layout = () => {
//   return (
// <div className="w-full h-screen overflow-hidden bg-white text-white flex flex-col">
//   {/* Header fixed at top */}
//   <div className="bg-black">
//     <Header />
//   </div>

//   {/* Sidebar + Main */}
//   <div className="flex flex-1 overflow-hidden">
//     {/* Sidebar fixed width */}
//     <div className="w-70 bg-gray-800"
//     // className={`
//     //       ${expanded ? "w-72" : "w-[80px]"}
//     //       bg-gray-800
//     //     `}
    
    
//     >
//       <SidebarLayout />
//     </div>

//     {/* Main content (non-scrollable) */}
//     <div className="flex-1 flex flex-col min-h-0 overflow-hidden -mt-15">
//   <div className="flex-1">
//     <App />
//   </div>
// </div>
//   </div>
// </div>
//   );
// };

// export default Layout;




import React from 'react';
import SidebarLayout from './components/Sidebar';
import App from './App';
import './index.css';
import Header from './components/Header';

const Layout = () => {
  return (
    <div className="w-full h-screen overflow-hidden flex flex-col">
      <div className="bg-black text-white">
        <Header />
      </div>
      <div className="flex flex-1 overflow-hidden">
        <SidebarLayout />
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden -mt-15">
          <App />
        </div>
      </div>
    </div>
  );
};

export default Layout;










// import React, { useState } from 'react';
// import Sidebar from "./components/Sidebar";
// import App from "./App";

// const Layout = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(true);

//   return (
//     <div className="flex w-full min-h-screen bg-black text-white relative">
//       {/* Sidebar with absolute positioning - doesn't affect layout */}
//       <div className={`
//         absolute top-0 left-0 h-full bg-gray-900 
//         transition-transform duration-300 ease-in-out
//         z-40
//         ${sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'}
//       `}>
//         <Sidebar 
//           isOpen={sidebarOpen} 
//           onToggle={() => setSidebarOpen(!sidebarOpen)}
//         />
//       </div>
      
//       {/* Main content that always takes full width */}
//       <div className={`
//         flex-1 transition-all duration-300 ease-in-out
//         ${sidebarOpen ? 'ml-64' : 'ml-0'} // Margin shifts when sidebar is open
//         min-w-0
//       `}>
//         <App />
//       </div>

//       {/* Toggle button */}
//       <button
//         onClick={() => setSidebarOpen(!sidebarOpen)}
//         className="fixed top-4 left-4 z-50 p-2 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors"
//       >
//         {sidebarOpen ? '←' : '→'}
//       </button>
//     </div>
//   );
// };

// export default Layout;








// Layout.jsx
// import React from "react";
// import SidebarLayout from "./components/Sidebar";
// import App from "./App";
// import "./index.css";
// import Header from "./components/Header";

// const Layout = () => {
//   return (
//     <div className="w-full h-screen overflow-hidden flex flex-col">
//       {/* Header */}
//       <div className="bg-black text-white">
//         <Header />
//       </div>

//       {/* Sidebar + Main
//       //<div className="flex-1 flex flex-col min-h-0 overflow-hidden -mt-15"> */}
// //   <div className="flex-1">
//         <SidebarLayout />
//           <App />
       
//       {/* </div> */}
//     </div>
//     </div>
//   );
// };

// export default Layout;





