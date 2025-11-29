import Link from "next/link";
import Image from "next/image";

export default function HobbiesList() {
  return (
      <div className="min-h-screen flex flex-col bg-[#90E0EF] font-sans">
      <header className="sticky top-0 z-50 flex flex-col md:flex-row justify-between items-center bg-[#00B4D8] px-6 py-4 shadow-md">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
         
        
          <div className="w-12 h-12 bg-white rounded-full p-0.5 flex items-center justify-center overflow-hidden shadow-sm">
             <img 
               src="kath.jpg" 
               alt="Angel Kathlene's Space"
               className="w-full h-full object-cover rounded-full"
             />
          </div>
          <span className="text-2xl md:text-3xl font-bold text-white tracking-wide">
            Angel Kathlene's Space
          </span>
        </div>
        <nav className="flex gap-5">
         
          <Link href="/" className="text-white text-lg hover:underline">Home</Link>
          <Link href="/about" className="text-white text-lg hover:underline">About</Link>
          <Link href="/education" className="text-white text-lg hover:underline">Education</Link>
          <Link href="/hobbies" className="text-white text-lg font-bold underline">Hobbies</Link>
          <Link href="/contact" className="text-white text-lg hover:underline">Contact</Link>
        </nav>
      </header>

      
      <main className="flex-grow flex flex-col items-center justify-center py-12 px-6 bg-[#90E0EF]">
        
        <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl max-w-2xl w-full border border-cyan-100">
          <h1 className="text-4xl font-extrabold text-[#0891b2] mb-10 text-center tracking-tight">
            My Hobbies
          </h1>
          
          <ul className="space-y-6">
            
           
            <li className="flex items-center gap-4 group p-3 hover:bg-cyan-50 rounded-xl transition">
              <div className="flex-shrink-0 w-12 h-12 bg-cyan-500 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                <span>📚</span>
              </div>
              <span className="text-xl font-semibold text-gray-700">Reading Wattpad Stories</span>
            </li>

           
            <li className="flex items-center gap-4 group p-3 hover:bg-cyan-50 rounded-xl transition">
              <div className="flex-shrink-0 w-12 h-12 bg-cyan-500 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                <span>💻</span>
              </div>
              <span className="text-xl font-semibold text-gray-700">Watching K-Drama's</span>
            </li>

            <li className="flex items-center gap-4 group p-3 hover:bg-cyan-50 rounded-xl transition">
              <div className="flex-shrink-0 w-12 h-12 bg-cyan-500 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                <span>✈️</span>
              </div>
              <span className="text-xl font-semibold text-gray-700">Traveling</span>
            </li>

           
            <li className="flex items-center gap-4 group p-3 hover:bg-cyan-50 rounded-xl transition">
              <div className="flex-shrink-0 w-12 h-12 bg-cyan-500 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                <span>💵</span>
              </div>
              <span className="text-xl font-semibold text-gray-700"> Collecting New Money</span>
            </li>
          </ul>

        </div>
      </main>

     <footer className="bg-[#00B4D8] text-white text-center py-6 mt-auto">
        <p className="font-medium">&copy; 2025 Angel Kathlene's Space</p>
      </footer>
    </div>
  );
}