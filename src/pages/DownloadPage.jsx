import { motion } from 'framer-motion';

const ANDROID_STEPS = [
  { step: 1, title: 'Download APK', desc: "Tap Android APK on the Home page to save the installer to your phone's Downloads folder." },
  { step: 2, title: 'Allow Unknown Apps', desc: 'When prompted by Android, tap Settings and enable Allow from this source for your browser or file manager.' },
  { step: 3, title: 'Install & Open', desc: 'Tap Install and wait a few seconds. Launch Hostel Frontend from your app drawer.' },
  { step: 4, title: 'Demo or Live Sign-In', desc: 'Pick any of the 6 roles on the login screen for Demo Mode, or enter your Roll No / Staff ID for the live API.' },
];

const IOS_STEPS = [
  { step: 1, title: 'Get the iOS Build', desc: 'Tap iOS App on the Home page (or open your TestFlight invite link) on your iPhone or iPad.' },
  { step: 2, title: 'Install via TestFlight / Sideload', desc: 'Install directly in TestFlight, or install the .ipa using Apple Configurator / AltStore / Sideloadly.' },
  { step: 3, title: 'Trust Profile (If Sideloaded)', desc: 'Go to Settings → General → VPN & Device Management and tap Trust on the developer certificate.' },
  { step: 4, title: 'Open & Sign In', desc: 'Launch the app from your Home Screen and sign in with your Roll No / Staff ID or explore Demo Mode.' },
];

export default function DownloadPage() {
  return (
    <div className="py-12 lg:py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 4-Step Android Installation Guide */}
        <section className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-extrabold text-[#1D2759]"
          >
            How to Install on Android
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ANDROID_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 240, damping: 22 }}
                whileHover={{ y: -4, boxShadow: '0 14px 30px rgba(29, 39, 89, 0.08)' }}
                className="bg-white border border-slate-200/90 rounded-[20px] p-5 space-y-2 shadow-sm"
              >
                <span className="w-8 h-8 rounded-full bg-[#1D2759] text-white text-xs font-bold flex items-center justify-center">
                  {item.step}
                </span>
                <h3 className="font-bold text-[#1D2759]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4-Step iOS Installation Guide */}
        <section className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-2xl font-extrabold text-[#1D2759]"
          >
            How to Install on iOS
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IOS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 240, damping: 22 }}
                whileHover={{ y: -4, boxShadow: '0 14px 30px rgba(29, 39, 89, 0.08)' }}
                className="bg-white border border-slate-200/90 rounded-[20px] p-5 space-y-2 shadow-sm"
              >
                <span className="w-8 h-8 rounded-full bg-[#1D2759] text-white text-xs font-bold flex items-center justify-center">
                  {item.step}
                </span>
                <h3 className="font-bold text-[#1D2759]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Release Notes */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 space-y-4 shadow-sm"
        >
          <h2 className="text-xl font-extrabold text-[#1D2759]">Release Notes — v1.0.0</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2.5"><span className="text-[#1D2759] font-bold">&bull;</span> Full 6-role UI: Student, Student Coordinator, Faculty/Student Affairs, Warden, Gate Guard, and Super Admin.</li>
            <li className="flex items-start gap-2.5"><span className="text-[#1D2759] font-bold">&bull;</span> Camera-based Gate Barcode Scanner with Entry/Exit toggle and demo scan simulation.</li>
            <li className="flex items-start gap-2.5"><span className="text-[#1D2759] font-bold">&bull;</span> Yearly 5-entry late-entry quota tracking and outing permission approval workflows.</li>
            <li className="flex items-start gap-2.5"><span className="text-[#1D2759] font-bold">&bull;</span> Cross-hostel data request dashboard and temporary Acting Warden delegation support.</li>
          </ul>
        </motion.section>
      </div>
    </div>
  );
}
