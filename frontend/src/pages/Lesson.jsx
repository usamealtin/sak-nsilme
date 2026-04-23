import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Lesson = () => {
  const navigate = useNavigate();
  const initialCss = `.grid-container {
  display: grid;
  /* Modify the grid properties below */
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.box {
  background-color: #4f46e5;
  color: white;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  font-weight: 800;
  font-size: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.box:hover {
  transform: translateY(-5px);
}`;

  const [cssCode, setCssCode] = useState(initialCss);
  const [srcDoc, setSrcDoc] = useState('');

  const htmlCode = `
    <div class="grid-container">
      <div class="box">1</div>
      <div class="box">2</div>
      <div class="box">3</div>
      <div class="box">4</div>
      <div class="box">5</div>
      <div class="box">6</div>
    </div>
  `;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSrcDoc(`
        <html>
          <head>
            <style>
              body { 
                font-family: 'Inter', sans-serif; 
                margin: 0; 
                padding: 24px; 
                background-color: #f8fafc; 
              }
              ${cssCode}
            </style>
          </head>
          <body>
            ${htmlCode}
          </body>
        </html>
      `);
    }, 250); // Debounce typing to prevent stuttering

    return () => clearTimeout(timeout);
  }, [cssCode]);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
        {/* Left side: Lesson Text */}
        <div className="w-full md:w-1/3 bg-white border-r border-gray-200 flex flex-col h-[calc(100vh-64px)]">
          <div className="p-8 overflow-y-auto flex-grow">
          <div className="mb-2 text-sm font-bold tracking-wider text-indigo-600 uppercase">Module 1</div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">Mastering CSS Grid</h1>
          
          <div className="prose prose-indigo prose-lg text-gray-600">
            <p>
              CSS Grid Layout is the most powerful layout system available in CSS. It is a 2-dimensional system, meaning it can handle both columns and rows, unlike flexbox which is largely a 1-dimensional system.
            </p>
            
            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Your Mission 🚀</h3>
            <p>
              On the right, we have a container with 6 boxes. The current layout uses <code>grid-template-columns: 1fr 1fr;</code> to split them into 2 columns.
            </p>
            <p>
              Try experimenting with the code in the editor:
            </p>
            <ul className="list-disc pl-5 space-y-3 mt-4 mb-8">
              <li>Change it to <code>repeat(3, 1fr)</code> to create 3 equal columns.</li>
              <li>Try <code>200px 1fr</code> to make the first column exactly 200px and let the second fill the remaining space.</li>
              <li>Add <code>grid-template-rows: 150px 150px;</code> to make the first two rows strictly 150px tall.</li>
            </ul>
            
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-5 rounded-r-lg mt-8 shadow-sm">
              <p className="text-indigo-900 font-medium m-0 flex items-start">
                <span className="mr-2 text-xl">💡</span>
                <span>The preview panel on the bottom right will automatically render your code as you type. Watch the magic happen!</span>
              </p>
            </div>
          </div>
        </div>
        
        {/* Sticky footer for action */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 mt-auto">
          <button 
            onClick={() => navigate('/quiz')} // We will build this in the next step
            className="w-full bg-indigo-600 text-white font-bold py-4 px-6 rounded-xl hover:bg-indigo-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Take the Quiz Assessment →
          </button>
        </div>
      </div>

        {/* Right side: Editor & Live Preview */}
        <div className="w-full md:w-2/3 flex flex-col h-[calc(100vh-64px)] bg-gray-50">
        
        {/* Editor Half */}
        <div className="h-1/2 flex flex-col border-b border-gray-300 shadow-sm z-10 relative">
          <div className="bg-[#1e1e1e] text-gray-400 text-xs py-3 px-6 uppercase font-bold tracking-widest flex justify-between items-center border-b border-[#2d2d2d]">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-gray-300">styles.css</span>
            </div>
            <span className="text-gray-500">Monaco Editor</span>
          </div>
          <div className="flex-grow bg-[#1e1e1e] pt-2">
            <Editor
              height="100%"
              defaultLanguage="css"
              theme="vs-dark"
              value={cssCode}
              onChange={(value) => setCssCode(value || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 16,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                wordWrap: 'on',
                padding: { top: 16, bottom: 16 },
                scrollBeyondLastLine: false,
                smoothScrolling: true,
                cursorBlinking: "smooth"
              }}
            />
          </div>
        </div>

        {/* Preview Half */}
        <div className="h-1/2 bg-white relative flex flex-col">
          <div className="bg-gray-100/80 backdrop-blur text-gray-600 text-xs py-3 px-6 uppercase font-bold tracking-widest border-b border-gray-200 flex items-center justify-between absolute top-0 w-full z-10">
            <span>Live Preview</span>
            <span className="flex items-center space-x-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-green-600 normal-case tracking-normal ml-2">Synced</span>
            </span>
          </div>
          <iframe
            srcDoc={srcDoc}
            title="live-preview"
            sandbox="allow-scripts"
            className="flex-grow w-full border-none pt-12"
          />
        </div>

        </div>
      </div>
    </div>
  );
};

export default Lesson;
