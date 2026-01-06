
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Calendar, Globe, PhoneCall } from 'lucide-react';

const InfoSection: React.FC = () => {
  const details = [
    {
      icon: <Calendar className="text-yellow-500" />,
      title: "جلسات پرستشی",
      desc: "یکشنبه‌ها ساعت ۱:۰۰ بعد از ظهر (EST)",
      isLtr: false
    },
    {
      icon: <MapPin className="text-yellow-500" />,
      title: "آدرس ما",
      desc: "10613 Georgia Ave, Silver Spring, MD 20902",
      isLtr: true
    },
    {
      icon: <Globe className="text-yellow-500" />,
      title: "شرکت آنلاین",
      desc: "از طریق لینک FreeConferenceCall به ما بپیوندید",
      isLtr: false
    },
    {
      icon: <PhoneCall className="text-yellow-500" />,
      title: "تماس تلفنی",
      desc: "(518) 318-7878",
      isLtr: true
    }
  ];

  return (
    <section id="info" className="py-24 px-4 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {details.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
              className="glass-effect p-8 rounded-3xl text-center transition-colors"
            >
              <div className="inline-block p-4 bg-white/5 rounded-2xl mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p 
                className={`text-gray-400 text-sm leading-relaxed ${item.isLtr ? 'font-mono tracking-wider' : ''}`}
                dir={item.isLtr ? 'ltr' : 'rtl'}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
