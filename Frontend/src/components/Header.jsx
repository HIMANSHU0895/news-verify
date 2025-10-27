/* eslint-disable no-unused-vars */
// /* eslint-disable no-unused-vars */
// import React from 'react';
// import { Menu } from 'lucide-react';

// const Header = ({ onMenuClick }) => {
//   return (
//     <header className="p-4 border-b border-gray-800 flex items-center justify-between">
//       {/* <button 
//         onClick={onMenuClick}
//         className="p-2 rounded-md hover:bg-gray-800 transition-colors"
//       >
//         <Menu size={24} />
//       </button> */}
//       <h1 className="text-4xl font-bold text-blue-400">NewsVerify</h1>
//       <div className="w-10"></div> {/* Spacer for balance */}
//     </header>
//   );
// };

// export default Header;

import React from 'react';
import { Menu } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  return (
    <header className="p-4 border-b border-gray-800 flex items-center justify-between">
      {/* Optional menu button */}
      {/* <button onClick={onMenuClick} className="p-2 rounded-md hover:bg-gray-800 transition-colors">
        <Menu size={24} />
      </button> */}
      <h1 className="text-4xl font-bold text-blue-400">NewsVerify</h1>
      <div className="w-10"></div> {/* Spacer for balance */}
    </header>
  );
};

export default Header;



// import React from 'react';
// import { Menu } from 'lucide-react';

// const Header = ({ onMenuClick }) => {
//   return (
//     <header className="p-4 border-b border-gray-800 flex items-center justify-between lg:hidden">
//       <button 
//         onClick={onMenuClick}
//         className="p-2 rounded-md hover:bg-gray-800 transition-colors"
//       >
//         <Menu size={24} />
//       </button>
//       <h1 className="text-xl font-bold text-blue-400">NewsVerify</h1>
//       <div className="w-10"></div>
//     </header>
//   );
// };

// export default Header;