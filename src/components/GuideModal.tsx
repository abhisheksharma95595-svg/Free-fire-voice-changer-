import React from 'react';
import { X, ShieldCheck, Smartphone, Monitor, Headphones, Split, AlertTriangle, Zap, CheckCircle2 } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'hi' | 'en';
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="cyber-card bg-[#0E0E17] max-w-2xl w-full rounded-2xl p-6 relative max-h-[90vh] overflow-y-auto border border-amber-500/30 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF4D00] to-[#FFB800] flex items-center justify-center text-black font-extrabold shadow-lg">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-orbitron font-extrabold text-lg sm:text-xl text-[#FFB800]">
              {lang === 'hi' ? 'फ्री फायर में डायरेक्ट आवाज़ कैसे भेजें?' : 'How to Route Voice into Free Fire'}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === 'hi'
                ? 'डायरेक्ट लाइव बाईपास गाइड (Android मोबाइल और PC एमुलेटर)'
                : 'Direct Live Audio Routing Guide for Mobile & PC Emulators'}
            </p>
          </div>
        </div>

        {/* Anti-Ban Safety Notice */}
        <div className="mb-5 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-200">
            <strong className="text-white block font-semibold mb-0.5">
              {lang === 'hi' ? '100% सुरक्षित (Anti-Ban Guarantee):' : '100% Safe (No Ban Risk):'}
            </strong>
            {lang === 'hi'
              ? 'यह वॉइस चेंजर ब्राउज़र के हार्डवेयर ऑडियो इंजन पर चलता है। यह फ्री फायर के APK या गेम फाइल्स में कोई बदलाव नहीं करता। इसलिए आपकी आईडी पर कोई बैन नहीं लगेगा!'
              : 'This engine operates through standard browser audio drivers without modifying Free Fire APK files or system memory. It is 100% compliant and undetectable.'}
          </div>
        </div>

        {/* Methods */}
        <div className="space-y-4">
          {/* Method 1 */}
          <div className="bg-black/50 p-4 rounded-xl border border-white/5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF4D00] text-black font-orbitron font-black text-xs flex items-center justify-center shrink-0">
                1
              </span>
              <h4 className="font-orbitron font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <Split className="w-4 h-4 text-amber-400" />
                <span>
                  {lang === 'hi'
                    ? 'तरीका 1: फ्लोटिंग विंडो / स्प्लिट स्क्रीन (बिना किसी ऐप के)'
                    : 'Method 1: Floating Window / Split Screen (No Extra Apps)'}
                </span>
              </h4>
            </div>

            <ol className="text-xs text-slate-300 space-y-1.5 pl-8 list-decimal">
              <li>
                {lang === 'hi'
                  ? 'इस पेज पर अपना पसंदीदा वॉइस मोड (जैसे राइस्टार या गर्ल) चुनें और START बटन दबाएं।'
                  : 'Select your preferred voice preset (Raistar, Girl, Robot) and press START.'}
              </li>
              <li>
                {lang === 'hi'
                  ? 'फोन के Recent Apps बटन पर टैप करें। क्रोम के आइकॉन पर टैप करके "Open in Pop-up view" (फ्लोटिंग विंडो) चुनें।'
                  : 'Open Android Recent Apps, tap the Chrome icon and select "Open in Pop-up view" or "Split screen".'}
              </li>
              <li>
                {lang === 'hi'
                  ? 'अब Free Fire गेम खोलें। फ्लोटिंग विंडो को स्क्रीन के एक कोने में छोटा करके रख दें।'
                  : 'Launch Free Fire. Keep this voice changer floating in a corner so the browser stays active.'}
              </li>
              <li>
                {lang === 'hi'
                  ? 'गेम में माइक ऑन करें! आपकी बदली हुई आवाज सीधे टीममेट्स को सुनाई देगी।'
                  : 'Turn on in-game squad mic! Your teammates will hear your modified pitch in real-time.'}
              </li>
            </ol>
          </div>

          {/* Method 2 */}
          <div className="bg-black/50 p-4 rounded-xl border border-white/5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-500 text-black font-orbitron font-black text-xs flex items-center justify-center shrink-0">
                2
              </span>
              <h4 className="font-orbitron font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-amber-400" />
                <span>
                  {lang === 'hi'
                    ? 'तरीका 2: लेसर ऑडियो स्विच ऐप (Lesser AudioSwitch)'
                    : 'Method 2: Lesser AudioSwitch (Android Virtual Routing)'}
                </span>
              </h4>
            </div>

            <p className="text-xs text-slate-300 pl-8">
              {lang === 'hi'
                ? 'यदि आपका फोन बैकग्राउंड में क्रोम ऑडियो को रोकता है, तो प्ले स्टोर से फ्री "Lesser AudioSwitch" ऐप डाउनलोड करें। इसमें आउटपुट को इंटरनल इनपुट पर रूट कर दें। इससे 0ms डिले के साथ गेम में आवाज बाईपास हो जाती है।'
                : 'If your Android model pauses background web audio, install the free Lesser AudioSwitch utility from Play Store to route browser media output into the system microphone channel with 0ms latency.'}
            </p>
          </div>

          {/* Method 3 */}
          <div className="bg-black/50 p-4 rounded-xl border border-white/5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-400 text-black font-orbitron font-black text-xs flex items-center justify-center shrink-0">
                3
              </span>
              <h4 className="font-orbitron font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <Monitor className="w-4 h-4 text-cyan-400" />
                <span>
                  {lang === 'hi'
                    ? 'तरीका 3: PC और एमुलेटर (BlueStacks / LDPlayer)'
                    : 'Method 3: PC & Emulators (BlueStacks / LDPlayer)'}
                </span>
              </h4>
            </div>

            <ol className="text-xs text-slate-300 space-y-1.5 pl-8 list-decimal">
              <li>
                {lang === 'hi'
                  ? 'PC में फ्री "VB-Audio Virtual Cable" इनस्टॉल करें।'
                  : 'Install the free "VB-Audio Virtual Cable" software on your PC.'}
              </li>
              <li>
                {lang === 'hi'
                  ? 'Windows साउंड सेटिंग्स में ब्राउज़र का आउटपुट "CABLE Input" पर सेट करें।'
                  : 'Route your browser audio output to "CABLE Input".'}
              </li>
              <li>
                {lang === 'hi'
                  ? 'BlueStacks या LDPlayer की सेटिंग्स > ऑडियो में माइक्रोफोन को "CABLE Output" चुन लें।'
                  : 'In BlueStacks / LDPlayer Audio Settings, set Microphone to "CABLE Output". Done!'}
              </li>
            </ol>
          </div>

          {/* Golden Rules */}
          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl">
            <h5 className="font-orbitron font-bold text-xs text-amber-300 mb-2 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>{lang === 'hi' ? 'बेस्ट साउंड क्वालिटी के लिए जरूरी टिप्स' : 'Pro Gaming Audio Tips'}</span>
            </h5>
            <ul className="text-xs text-slate-300 space-y-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? 'हमेशा ईयरफोन या हेडफोन लगाकर खेलें ताकि माइक में स्पीकर की आवाज वापस न गूंजे (No Echo)।'
                    : 'Always use wired earphones or a headset to eliminate feedback echo loops.'}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? 'फोन की बैटरी सेटिंग्स में क्रोम को "Unrestricted" करें ताकि बैकग्राउंड में माइक बंद न हो।'
                    : 'Set Chrome battery usage to "Unrestricted" in Android settings to prevent sleep.'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Close CTA */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-[#FF4D00] to-[#FF8C00] hover:from-[#E04400] hover:to-[#FF7700] text-black font-orbitron font-black text-xs rounded-xl shadow-lg shadow-orange-500/20 active:scale-95 transition"
          >
            {lang === 'hi' ? 'समझ गया, गेम शुरू करें!' : 'Got It, Let’s Play!'}
          </button>
        </div>
      </div>
    </div>
  );
};
