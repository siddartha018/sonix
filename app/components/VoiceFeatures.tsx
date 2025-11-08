export default function VoiceFeatures() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100/50 px-6 py-20">
      <div className="max-w-7xl mx-auto relative">
        {/* Main grid layout */}
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left column - Title and first card */}
          <div className="col-span-3 relative">
            <h1 className="text-5xl font-bold leading-tight mb-12 text-slate-900">
              <span className="block">Any Voice,</span>
              <span className="block">Any Vibe</span>
            </h1>

            {/* Clone Voice Card */}
            <div className="bg-teal-700 rounded-3xl p-8 text-white">
              <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="12 3 20 7 20 17 12 21 4 17 4 7 12 3"></polyline>
                  <polyline points="12 12 20 7"></polyline>
                  <polyline points="12 12 12 21"></polyline>
                  <polyline points="12 12 4 7"></polyline>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Clone Voice in Seconds</h3>
              <p className="text-sm text-teal-50">Capture any voice with just a 30-second sample.</p>
            </div>
          </div>

          {/* Center column - Description and cards */}
          <div className="col-span-3 relative">
            {/* Description paragraph */}
            <p className="text-base text-slate-700 mb-8 leading-relaxed font-medium">
              AI-powered voice cloning, multilingual support, and real-time emotional expression.
            </p>

            {/* Decorative cross pattern */}
            

            {/* Multilingual Support Card */}
            <div className="bg-teal-700 rounded-3xl p-8 text-white mb-4">
              <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M2 12h20"></path>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Multilingual Support</h3>
              <p className="text-sm text-teal-50">Break language barriers with ease.</p>
            </div>
          </div>

          {/* Right-center column - API card and quotations */}
          <div className="col-span-3 relative">

            <div className="mb-8 flex items-center justify-center">
              <img
                src="/rtab.svg"
                alt="RTAB Illustration"
                className="w-16 h-16"
                draggable={false}
              />
            </div>
            {/* Real-Time API Card */}
            <div className="bg-teal-700 rounded-3xl p-8 text-white mb-8">
              <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-xs font-bold">
                API
              </div>
              <h3 className="text-2xl font-bold mb-3">Real-Time API & Batch</h3>
              <p className="text-sm text-teal-50">Integrate seamlessly with your workflow.</p>
            </div>

            {/* Quotation marks pattern */}
            
          </div>

          {/* Right column - Text-to-Speech card */}
          <div className="col-span-3 relative pt-4">
            <div className="bg-teal-700 rounded-3xl p-8 text-white">
              <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1C6.48 1 2 5.48 2 11s4.48 10 10 10 10-4.48 10-10S17.52 1 12 1zm-2 15l-5-5h4V7h2v4h4l-5 5z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Text-to-Speech in Custom</h3>
              <p className="text-sm text-teal-50">Transform any text into speech</p>
             
            </div>
            <div className="mt-6 flex items-center justify-center">
                <img
                  src="/tts.svg"
                  alt="Text-to-Speech Illustration"
                  className="w-16 h-16"
                  draggable={false}
                />
              </div>
          </div>
        </div>
      </div>
    </div>
  )
}
