/* eslint-disable no-unused-vars */
// import React from 'react';
// import { X, Home, History, Settings, HelpCircle, BarChart3 } from 'lucide-react';

// const Sidebar = ({ isOpen, onClose }) => {
//   return (
//     <>
//       {/* Sidebar */}
//       <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
//         <div className="p-4 border-b border-gray-800 flex items-center justify-between lg:justify-center">
//           <span className="text-lg font-bold text-blue-400">NewsVerify</span>
//           <button 
//             onClick={onClose}
//             className="lg:hidden p-1 rounded-md hover:bg-gray-800"
//           >
//             <X size={20} />
//           </button>
//         </div>
//         <nav className="p-4">
//           <ul className="space-y-2">
//             <li>
//               <a href="#" className="flex items-center p-3 rounded-lg bg-gray-800 text-white">
//                 <Home size={20} className="mr-3" />
//                 <span>Dashboard</span>
//               </a>
//             </li>
//             <li>
//               <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//                 <History size={20} className="mr-3" />
//                 <span>History</span>
//               </a>
//             </li>
//             <li>
//               <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//                 <BarChart3 size={20} className="mr-3" />
//                 <span>Statistics</span>
//               </a>
//             </li>
//             <li>
//               <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//                 <Settings size={20} className="mr-3" />
//                 <span>Settings</span>
//               </a>
//             </li>
//             <li>
//               <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//                 <HelpCircle size={20} className="mr-3" />
//                 <span>Help & Support</span>
//               </a>
//             </li>
//           </ul>
//         </nav>
//       </div>

//       {/* Overlay for mobile when sidebar is open */}
//       {isOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={onClose}
//         ></div>
//       )}
//     </>
//   );
// };

// export default Sidebar;


// import React from 'react';
// import { Home, History, Settings, HelpCircle, BarChart3 } from 'lucide-react';

// const Sidebar = () => {
//   return (
//     <div className="w-64 bg-gray-900 h-screen flex flex-col">
//       {/* Sidebar Header */}
//       <div className="p-4 border-b border-gray-800">
//         <h1 className="text-xl font-bold text-blue-400">NewsVerify</h1>
//       </div>
      
//       {/* Navigation Items */}
//       <nav className="flex-1 p-4 overflow-y-auto">
//         <ul className="space-y-2">
//           <li>
//             <a href="#" className="flex items-center p-3 rounded-lg bg-gray-800 text-white">
//               <Home size={20} className="mr-3" />
//               <span>Dashboard</span>
//             </a>
//           </li>
//           <li>
//             <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//               <History size={20} className="mr-3" />
//               <span>History</span>
//             </a>
//           </li>
//           <li>
//             <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//               <BarChart3 size={20} className="mr-3" />
//               <span>Statistics</span>
//             </a>
//           </li>
//           <li>
//             <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//               <Settings size={20} className="mr-3" />
//               <span>Settings</span>
//             </a>
//           </li>
//           <li>
//             <a href="#" className="flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
//               <HelpCircle size={20} className="mr-3" />
//               <span>Help & Support</span>
//             </a>
//           </li>
//         </ul>
//       </nav>
//     </div>
//   );
// };

// export default Sidebar;



// import { MoreVertical, ChevronLast, ChevronFirst } from "lucide-react"
// import { useContext, createContext, useState } from "react"

// const SidebarContext = createContext()

// export default function SidebarLayout({ children }) {
//   return (
//     <div className="flex h-screen">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main content */}
//       <main className="flex-1 bg-gray-50 p-6 overflow-auto">
//         {children}
//       </main>
//     </div>
//   )
// }

// function Sidebar() {
//   const [expanded, setExpanded] = useState(true)

//   return (
//     <aside
//       className={`h-screen transition-all duration-300 ${
//         expanded ? "w-64" : "w-16"
//       } bg-white border-r shadow-sm flex flex-col`}
//     >
//       {/* Top section */}
//       <div className="p-4 pb-2 flex justify-between items-center">
//         <img
//           src="https://img.logoipsum.com/243.svg"
//           className={`overflow-hidden transition-all ${
//             expanded ? "w-32" : "w-0"
//           }`}
//           alt="Logo"
//         />
//         <button
//           onClick={() => setExpanded((curr) => !curr)}
//           className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
//         >
//           {expanded ? <ChevronFirst /> : <ChevronLast />}
//         </button>
//       </div>

//       {/* Sidebar items */}
//       <SidebarContext.Provider value={{ expanded }}>
//         <ul className="flex-1 px-3 space-y-1">
//           {/* Example items */}
//           <SidebarItem text="Dashboard" icon={<MoreVertical size={20} />} active />
//           <SidebarItem text="Settings" icon={<MoreVertical size={20} />} />
//           <SidebarItem text="Profile" icon={<MoreVertical size={20} />} alert />
//         </ul>
//       </SidebarContext.Provider>

//       {/* Bottom user section */}
//       <div className="border-t flex p-3 items-center">
//         <img
//           src="https://ui-avatars.com/api/?background=c7d2fe&color=3730a3&bold=true"
//           alt="User avatar"
//           className="w-10 h-10 rounded-md"
//         />
//         <div
//           className={`overflow-hidden transition-all ${
//             expanded ? "w-52 ml-3" : "w-0"
//           }`}
//         >
//           <div className="leading-4">
//             <h4 className="font-semibold">John Doe</h4>
//             <span className="text-xs text-gray-600">johndoe@gmail.com</span>
//           </div>
//         </div>
//       </div>
//     </aside>
//   )
// }

// export function SidebarItem({ icon, text, active, alert }) {
//   const { expanded } = useContext(SidebarContext)

//   return (
//     <li
//       className={`
//         relative flex items-center py-2 px-3
//         font-medium rounded-md cursor-pointer
//         transition-colors group
//         ${
//           active
//             ? "bg-gradient-to-tr from-indigo-200 to-indigo-100 text-indigo-800"
//             : "hover:bg-indigo-50 text-gray-600"
//         }
//       `}
//     >
//       {icon}
//       <span
//         className={`overflow-hidden transition-all ${
//           expanded ? "w-52 ml-3" : "w-0"
//         }`}
//       >
//         {text}
//       </span>

//       {alert && (
//         <div
//           className={`absolute right-2 w-2 h-2 rounded-full bg-indigo-400 ${
//             expanded ? "" : "top-2"
//           }`}
//         />
//       )}
//     </li>
//   )
// }




// import {  ChevronLast, ChevronFirst ,User,LayoutDashboard,Settings} from "lucide-react"
// import { useContext, createContext, useState } from "react"

// const SidebarContext = createContext()

// export default function SidebarLayout({ children }) {
//   const [open, setOpen] = useState(false)

//   return (
//     <div className="flex h-screen relative">
//       {/* Sidebar (slides in/out) */}
//       <aside
//         className={`
//           fixed top-0 left-0 h-full bg-white border-r shadow-sm
//           transform transition-transform duration-300 ease-in-out z-50
//           ${open ? "translate-x-0 w-64" : "-translate-x-full w-64"}
//         `}
//       >
//         <div className="p-4 pb-2 flex justify-between items-center">
//           <img
//             src="https://img.logoipsum.com/243.svg"
//             className="w-32"
//             alt="Logo"
//           />
//           <button
//             onClick={() => setOpen(false)}
//             className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
//           >
//             <ChevronFirst />
//           </button>
//         </div>

//         <SidebarContext.Provider value={{ expanded: true }}>
//           <ul className="flex-1 px-3 space-y-1">
//             <SidebarItem text="Dashboard" icon={<LayoutDashboard  size={20} />} active />
//             <SidebarItem text="Settings" icon={<Settings size={20} />} />
//             <SidebarItem text="Profile" icon={<User size={20} />} alert />
//           </ul>
//         </SidebarContext.Provider>

//         <div className="border-t flex p-3 items-center">
//           <img
//             src="https://ui-avatars.com/api/?background=c7d2fe&color=3730a3&bold=true"
//             alt="User avatar"
//             className="w-10 h-10 rounded-md"
//           />
//           <div className="ml-3">
//             <h4 className="font-semibold">John Doe</h4>
//             <span className="text-xs text-gray-600">johndoe@gmail.com</span>
//           </div>
//         </div>
//       </aside>

//       {/* Overlay when sidebar is open (mobile friendly) */}
//       {open && (
//         <div
//           onClick={() => setOpen(false)}
//           className="fixed inset-0 bg-black bg-opacity-30 z-40"
//         />
//       )}

//       {/* Main content */}
//       <main className="flex-1 bg-gray-50 p-6 overflow-auto w-full">
//         {/* Button to open sidebar */}
//         <button
//           onClick={() => setOpen(true)}
//           className="p-2 mb-4 bg-indigo-500 text-white rounded-md shadow hover:bg-indigo-600"
//         >
//           <ChevronLast className="inline mr-1" />
//           Open Menu
//         </button>

//         {children}
//       </main>
//     </div>
//   )
// }

// export function SidebarItem({ icon, text, active, alert }) {
//   return (
//     <li
//       className={`
//         relative flex items-center py-2 px-3
//         font-medium rounded-md cursor-pointer
//         transition-colors group
//         ${
//           active
//             ? "bg-gradient-to-tr from-indigo-200 to-indigo-100 text-indigo-800"
//             : "hover:bg-indigo-50 text-gray-600"
//         }
//       `}
//     >
//       {icon}
//       <span className="ml-3">{text}</span>

//       {alert && (
//         <div className="absolute right-2 w-2 h-2 rounded-full bg-indigo-400" />
//       )}
//     </li>
//   )
// }











// // SidebarLayout.jsx
// import React, { useContext, createContext, useState } from "react";
// import {
//   ChevronLast,
//   ChevronFirst,
//   User,
//   LayoutDashboard,
//   Settings,
// } from "lucide-react";

// const SidebarContext = createContext();

// export default function SidebarLayout({ children }) {
//   const [expanded, setExpanded] = useState(true);

//   return (
//     <div className="flex h-screen w-52 bg-gray-800 text-white border-r border-gray-600">
//       {/* Sidebar */}
//       <aside
//         className={`
//           h-full border-r shadow-sm transition-all duration-300
//           ${expanded ? "w-[900px]" : "w-[80px]"}
//           bg-grey-500 text-gray-200
//         `}
//       >
//         {/* Logo + Toggle */}
//         <div className="p-6 pb-2 flex justify-between items-center">
//           {/* <img
//             src="https://img.logoipsum.com/243.svg"
//             alt="Logo"
//             className={`transition-all ${expanded ? "w-52" : "w-0"}`}
//           /> */}
//           {/* <button
//             onClick={() => setExpanded((curr) => !curr)}
//             className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700"
//           >
//             {expanded ? (
//               <ChevronFirst className="text-white" />
//             ) : (
//               <ChevronLast className="text-white" />
//             )}
//           </button> */}
//         </div>

//         {/* Sidebar Items */}
//         <SidebarContext.Provider value={{ expanded }}>
//           <ul className="flex-1 px-1 space-y-2">
//             <SidebarItem text="Dashboard" icon={<LayoutDashboard size={30} />} active />
//             <SidebarItem text="Settings" icon={<Settings size={30} />} />
//             <SidebarItem text="Profile" icon={<User size={30} />} alert />
//           </ul>
//         </SidebarContext.Provider>

//         {/* User Section */}
//         <div className="border-t border-gray-700 flex p-3 items-center">
//           <img
            
//           />
//           <div
//             className={`ml-3 overflow-hidden transition-all ${
//               expanded ? "w-55 opacity-100" : "w-0 opacity-0"
//             }`}
//           >
//           </div>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 bg-gray-900 p-6 overflow-auto">{children}</main>
//     </div>
//   );
// }

// export function SidebarItem({ icon, text, active, alert }) {
//   const { expanded } = useContext(SidebarContext);

//   return (
//     <li
//       className={`
//         relative flex items-center py-2 px-3
//         font-medium rounded-md cursor-pointer
//         transition-colors group
//         ${
//           active
//             ? "bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white"
//             : "hover:bg-gray-800 text-gray-300"
//         }
//       `}
//     >
//       {icon}
//       <span
//         className={`ml-3 transition-all ${
//           expanded ? "opacity-100 w-auto" : "opacity-0 w-0"
//         }`}
//       >
//         {text}
//       </span>
//       {alert && (
//         <div className="absolute right-2 w-2 h-2 rounded-full bg-indigo-400" />
//       )}
//     </li>
//   );
// }








// SidebarLayout.jsx
// import React, { useContext, createContext, useState } from "react";
// import {
//   ChevronLast,
//   ChevronFirst,
//   User,
//   LayoutDashboard,
//   Settings,
// } from "lucide-react";

// const SidebarContext = createContext();

// export default function SidebarLayout({ children }) {
//   const [expanded, setExpanded] = useState(true);

//   return (
//     <div className="flex h-screen">
//       {/* Sidebar */}
//       <aside
//         className={`
//           h-full shadow-sm transition-all duration-300
//           ${expanded ? "w-72" : "w-[80px]"}
//           bg-gray-700 text-gray-200 border-r border-gray-600
//         `}
//       >
//         {/* Logo + Toggle */}
//         <div className="p-6 pb-2 flex justify-between items-center">
//           {/* <button
//             onClick={() => setExpanded((curr) => !curr)}
//             className="p-1.5 rounded-lg bg-gray-600 hover:bg-gray-500"
//           >
//             {expanded ? (
//               <ChevronFirst className="text-white" />
//             ) : (
//               <ChevronLast className="text-white" />
//             )}
//           </button> */}
//         </div>

//         {/* Sidebar Items */}
//         <SidebarContext.Provider value={{ expanded }}>
//           <ul className="flex-1 px-1 space-y-2 text-xl">
//             <SidebarItem text="Dashboard" icon={<LayoutDashboard size={24} />} active />
//             <SidebarItem text="Settings" icon={<Settings size={24} />} />
//             <SidebarItem text="Profile" icon={<User size={24} />} alert />
//           </ul>
//         </SidebarContext.Provider>

//         {/* User Section */}
//         {/* <div className="border-t border-gray-600 flex p-3 items-center">
//           <img alt="user" />
//           <div
//             className={`ml-3 overflow-hidden transition-all ${
//               expanded ? "w-40 opacity-100" : "w-0 opacity-0"
//             }`}
//           ></div>
//         </div> */}
//       </aside>

//       {/* Main Content */}
//       {/* <main className="flex-1 bg-gray-100 p-6 overflow-auto">{children}</main> */}
//     </div>
//   );
// }

// export function SidebarItem({ icon, text, active, alert }) {
//   const { expanded } = useContext(SidebarContext);

//   return (
//     <li
//       className={`
//         relative flex items-center py-2 px-3
//         font-medium rounded-md cursor-pointer
//         transition-colors group
//         ${
//           active
//             ? "bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white"
//             : "hover:bg-gray-600 text-gray-300"
//         }
//       `}
//     >
//       {icon}
//       <span
//         className={`ml-3 transition-all ${
//           expanded ? "opacity-100 w-auto" : "opacity-0 w-0"
//         }`}
//       >
//         {text}
//       </span>
//       {alert && (
//         <div className="absolute right-2 w-2 h-2 rounded-full bg-indigo-400" />
//       )}
//     </li>
//   );
// }





import React, { useContext, createContext, useState } from "react";
import { ChevronLast, ChevronFirst, User, LayoutDashboard, Settings } from "lucide-react";

const SidebarContext = createContext();

export default function SidebarLayout({ children }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex h-screen">
      <aside
        className={`
          h-full shadow-sm transition-all duration-300
          ${expanded ? "w-72" : "w-[80px]"}
          bg-gray-700 text-gray-200 border-r border-gray-600
        `}
      >
        <div className="p-6 pb-2 flex justify-between items-center"></div>
        <SidebarContext.Provider value={{ expanded }}>
          <ul className="flex-1 px-1 space-y-2 text-xl">
            <SidebarItem text="Dashboard" icon={<LayoutDashboard size={24} />} active />
            <SidebarItem text="Settings" icon={<Settings size={24} />} />
            <SidebarItem text="Profile" icon={<User size={24} />} alert />
          </ul>
        </SidebarContext.Provider>
      </aside>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}

export function SidebarItem({ icon, text, active, alert }) {
  const { expanded } = useContext(SidebarContext);

  return (
    <li
      className={`
        relative flex items-center py-2 px-3
        font-medium rounded-md cursor-pointer
        transition-colors group
        ${
          active
            ? "bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white"
            : "hover:bg-gray-600 text-gray-300"
        }
      `}
    >
      {icon}
      <span
        className={`ml-3 transition-all ${
          expanded ? "opacity-100 w-auto" : "opacity-0 w-0"
        }`}
      >
        {text}
      </span>
      {alert && <div className="absolute right-2 w-2 h-2 rounded-full bg-indigo-400" />}
    </li>
  );
}
