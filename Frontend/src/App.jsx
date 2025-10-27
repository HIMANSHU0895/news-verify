// import React, { useState } from 'react';
// import { Paperclip, Send } from 'lucide-react';
// import Header from './components/Header';
// import './index.css';

// const App = () => {  
//   const [inputValue, setInputValue] = useState('');
//   const [prediction, setPrediction] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!inputValue.trim()) return;
// setPrediction("Processing... ⏳");

//     try {
//       const response = await fetch("http://127.0.0.1:5000/predict", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ news: inputValue }),
//       });
//       const data = await response.json();
//       setPrediction(data.prediction === 1 ? "Confirmed report: trustworthy information" : "Misleading content: cross-check facts");
//     } catch (error) {
//       console.error("Error fetching prediction:", error);
//       setPrediction("Error: Could not get prediction");
//     }
//   };

//   const handleAttachmentClick = () => {
//     alert("Attachment feature would open file dialog");
//   };

//   return (
//     <div className="flex flex-col min-h-screen w-full bg-black text-white">
//       {/* Header */}
//       {/* <Header /> */}
      
//       {/* Main content */}
//       <div className="flex-1 flex flex-col">
//         {/* Prediction Display */}
//         <div className="flex-1 flex items-center justify-center p-6 w-full">
//           {prediction ? (
//             <div className="bg-gray-900 p-8 rounded-2xl max-w-md w-full text-center mx-4">
//               <h1 className="text-xl font-semibold text-gray-200 mb-4">Prediction Result</h1>
//               {/* <p className="text-2xl font-bold text-white">{prediction}</p> */}
//              <p className={`text-2xl font-bold ${
//     prediction === "Confirmed report: trustworthy information"
//       ? "text-green-500"
//       : prediction === "Misleading content: cross-check facts"
//       ? "text-red-500"
//       : "text-yellow-400" // for processing or other messages
//   }`}>{prediction}</p>
//             </div>
//           ) : (
//             <div className="text-gray-500 text-5xl">
//               Type news below ⬇️
//             </div>
//           )}
//         </div>
        
//         {/* Input Bar */}
//         <form 
//           onSubmit={handleSubmit}
//           className="w-full p-4 border-t border-gray-800"
//         >
//           <div className="flex items-center bg-gray-900 rounded-2xl px-4 py-3 max-w-2xl mx-auto">
//             <input
//               type="text"
//               value={inputValue}
//               onChange={(e) => setInputValue(e.target.value)}
//               placeholder="Paste your news content..."
//               className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-lg px-2 py-2 w-full"
//             />
//             <div className="flex items-center space-x-2">
//               <button
//                 type="button"
//                 onClick={handleAttachmentClick}
//                 className="text-gray-500 hover:text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
//               >
//                 <Paperclip size={20} />
//               </button>
//               <button
//                 type="submit"
//                 className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
//               >
//                 <Send size={20} />
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default App; // Export with new name



import React, { useState } from 'react';
import { Paperclip, Send } from 'lucide-react';
import Header from './components/Header';
import './index.css';

const App = () => {  
  const [inputValue, setInputValue] = useState('');
  const [prediction, setPrediction] = useState('');
  const [summary, setSummary] = useState(''); // New state for summary

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setPrediction("Processing... ⏳");
    setSummary(""); // reset summary

    try {
      const response = await fetch("http://127.0.0.1:5000/analyze", { // changed endpoint to /analyze
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ news: inputValue }),
      });
      const data = await response.json();

      if (data.prediction === "true") {
        setPrediction("Confirmed report: trustworthy information");
        setSummary(data.summary || "");
      } else {
        setPrediction("Misleading content: cross-check facts");
        setSummary(""); // don't show summary if false
      }
    } catch (error) {
      console.error("Error fetching prediction:", error);
      setPrediction("Error: Could not get prediction");
      setSummary("");
    }
  };

  const handleAttachmentClick = () => {
    alert("Attachment feature would open file dialog");
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-black text-white">
      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Prediction Display */}
        <div className="flex-1 flex items-center justify-center p-6 w-full">
          {prediction ? (
            <div className="bg-gray-900 p-8 rounded-2xl max-w-md w-full text-center mx-4">
              <h1 className="text-xl font-semibold text-gray-200 mb-4">Prediction Result</h1>
              <p className={`text-2xl font-bold ${
                prediction === "Confirmed report: trustworthy information"
                  ? "text-green-500"
                  : prediction === "Misleading content: cross-check facts"
                  ? "text-red-500"
                  : "text-yellow-400"
              }`}>{prediction}</p>

              {/* Summary section - only show if summary exists */}
              {summary && (
                <div className="mt-4 p-4 bg-gray-800 rounded-xl text-gray-200 text-left">
                  <h2 className="font-semibold mb-2 text-lg">Summary</h2>
                  <p>{summary}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-gray-500 text-5xl">
              Type news below ⬇️
            </div>
          )}
        </div>
        
        {/* Input Bar */}
        <form 
          onSubmit={handleSubmit}
          className="w-full p-4 border-t border-gray-800"
        >
          <div className="flex items-center bg-gray-900 rounded-2xl px-4 py-3 max-w-2xl mx-auto">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Paste your news content..."
              className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-lg px-2 py-2 w-full"
            />
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleAttachmentClick}
                className="text-gray-500 hover:text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
              >
                <Paperclip size={20} />
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
