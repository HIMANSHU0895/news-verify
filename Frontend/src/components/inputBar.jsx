// import { useState } from "react";
// import { Paperclip, Send } from "lucide-react"; // icons

// function InputBar({ onSubmit }) {
//   const [news, setNews] = useState("");

//   const handleSubmit = () => {
//     if (!news.trim()) return;
//     onSubmit(news);
//     setNews(""); // clear after sending
//   };

//   return (
//     <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-black/40 flex justify-center">
//       <div className="w-full max-w-3xl flex items-center bg-neutral-800 rounded-2xl px-4 py-3 shadow-lg">
//         {/* Text Input */}
//         <input
//           type="text"
//           className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg"
//           placeholder="Message NewsVerify"
//           value={news}
//           onChange={(e) => setNews(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
//         />

//         {/* Attachment Icon */}
//         <button className="mx-2 text-gray-400 hover:text-white">
//           <Paperclip size={20} />
//         </button>

//         {/* Send Button */}
//         <button
//           onClick={handleSubmit}
//           className="bg-blue-600 p-2 rounded-full hover:bg-blue-700"
//         >
//           <Send size={20} className="text-white" />
//         </button>
//       </div>
//     </div>
//   );
// }

// export default InputBar;
