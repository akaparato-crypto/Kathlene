import Link from "next/link";
import Image from "next/image";

export default function EducationList() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-gray-800">
      
      {/* Header Section */}
      <header className="sticky top-0 flex justify-between items-center bg-[#00B4D8] px-8 py-5 shadow-md z-10">
        <div className="flex items-center gap-3">
          {/* Profile Image - round and slightly larger */}
          <Image src="/kath.jpg" alt="Logo" width={40} height={40} className="rounded-full" />
          <span className="text-2xl font-bold text-white">Angel Kathlene's Space</span>
        </div>
        <nav className="flex gap-5">
          <Link href="/" className="text-white text-lg hover:underline">Home</Link>
          <Link href="/about" className="text-white text-lg hover:underline">About</Link>
          <Link href="/education" className="text-white text-lg font-bold underline">Education</Link>
          <Link href="/hobbies" className="text-white text-lg hover:underline">Hobbies</Link>
          <Link href="/contact" className="text-white text-lg hover:underline">Contact</Link>
        </nav>
      </header>

      {/* Main Content Section */}
      <main className="flex-grow flex flex-col items-center justify-center py-12 px-6 bg-[#90E0EF]">
        
        <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl max-w-2xl w-full border border-cyan-100">
          <h1 className="text-4xl font-extrabold text-[#0891b2] mb-10 text-center tracking-tight">
            My Educational Portfolio
          </h1>
          
          <ul className="space-y-8">
            {/* Item 1: Primary Level */}
            <li className="flex items-center gap-6 group p-4 hover:bg-cyan-50 rounded-xl transition">
              <div className="flex-shrink-0 w-16 h-16 bg-cyan-50 text-cyan-700 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition">
                <Image src="/primary.png" alt="Primary Level" width={40} height={40} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">PRIMARY LEVEL</p>
                <p className="text-xl font-semibold text-gray-800">Calabanga Central Division Pilot School</p>
              </div>
            </li>

            {/* Item 2: Secondary Level */}
            <li className="flex items-center gap-6 group p-4 hover:bg-cyan-50 rounded-xl transition">
              <div className="flex-shrink-0 w-16 h-16 bg-cyan-50 text-cyan-700 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition">
                <Image src="/secondary.png" alt="Secondary Level" width={40} height={40} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">SECONDARY LEVEL</p>
                <p className="text-xl font-semibold text-gray-800">Calabanga National Science High School</p>
              </div>
            </li>

            {/* Item 3: Tertiary Level - CORRECTED */}
            <li className="flex items-center gap-6 group p-4 hover:bg-cyan-50 rounded-xl transition">
              <div className="flex-shrink-0 w-16 h-16 bg-cyan-50 text-cyan-700 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition">
                <Image src="/tertiary.png" alt="Tertiary Level" width={40} height={40} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">TERTIARY LEVEL</p>
                <p className="text-xl font-semibold text-gray-800">Bachelor of Science in Information Technology - Naga College Foundation</p>
              </div>
            </li>
          </ul>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="bg-[#06b6d4] text-white text-center py-5 text-lg">
        &copy; 2025 Angel Kathlene's Space
      </footer>
    </div>
  );
}