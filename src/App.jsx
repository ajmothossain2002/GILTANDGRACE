import { FaMapMarkerAlt, FaFacebook, FaInstagram } from 'react-icons/fa';

function App() {
  return (
    <div className="min-h-screen bg-silk flex items-center justify-center p-4 font-sans text-gray-800">
      
      {/* Main Content Card */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden p-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-center mb-8">
          {/* Logo */}
          <div className="w-32 h-32 mb-4 flex items-center justify-center">
            <img src="/logo.png" alt="Gilt and Grace Logo" className="w-full h-full object-contain" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 text-center">Gilt and Grace</h1>
          <p className="text-gray-500 mt-2 text-center text-sm font-medium">
            BY ARITRI
          </p>
          <p className="text-gray-400 mt-1 text-center text-xs tracking-wide uppercase">
            Reviving Tradition, Redefining Fashion
          </p>
        </div>

        {/* Links / Buttons Section */}
        <div className="flex flex-col space-y-4">
          
          {/* Button 1: Locate Us on Map */}
          <a
            href="https://maps.app.goo.gl/18TfvgqDiJddKPuY6"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-5 py-4 bg-gray-50 text-gray-900 rounded-xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-gray-100 group"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-red-100 p-2.5 rounded-lg group-hover:bg-red-200 transition-colors duration-300">
                <FaMapMarkerAlt className="text-red-600 text-xl" />
              </div>
              <span className="font-semibold text-[15px]">Locate Us on Map</span>
            </div>
            <span className="text-gray-300 group-hover:text-gray-500 transition-colors">→</span>
          </a>

          {/* Button 2: Follow on Facebook */}
          <a
            href="https://www.facebook.com/profile.php?id=61593714488461"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-5 py-4 bg-blue-50 text-blue-900 rounded-xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-blue-100 group"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-2.5 rounded-lg group-hover:bg-blue-200 transition-colors duration-300">
                <FaFacebook className="text-blue-600 text-xl" />
              </div>
              <span className="font-semibold text-[15px]">Follow on Facebook</span>
            </div>
            <span className="text-blue-300 group-hover:text-blue-500 transition-colors">→</span>
          </a>

          {/* Button 3: Follow on Instagram */}
          <a
            href="https://www.instagram.com/giltandgracebyaritri/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-5 py-4 bg-pink-50 text-pink-900 rounded-xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-pink-100 group"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-pink-100 p-2.5 rounded-lg group-hover:bg-pink-200 transition-colors duration-300">
                <FaInstagram className="text-pink-600 text-xl" />
              </div>
              <span className="font-semibold text-[15px]">Follow on Instagram</span>
            </div>
            <span className="text-pink-300 group-hover:text-pink-500 transition-colors">→</span>
          </a>
          
        </div>
      </div>
      
    </div>
  );
}

export default App;
