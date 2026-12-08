import { motion } from 'framer-motion';
import { Cpu, Activity, Layout, Wifi, Zap, Box, Printer, Bot, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';

const equipment = [
  { name: 'Microcontrollers', icon: Cpu, items: ['Arduino Uno/Mega', 'ESP32', 'ESP8266', 'STM32 Nucleo'] },
  { name: 'Robotics & AI', icon: Bot, items: ['Autonomous Robot Kits', 'ESP32-CAM Vision', 'Edge AI Object Detection', 'Servo & Motor Control'] },
  { name: '3D Printing & CAD', icon: Printer, items: ['Anycubic Kobra S1 Printer', 'Multi-Color Filament (ACE)', '3D CAD Modeling', 'Custom Enclosures & Chassis'] },
  { name: 'Sensors', icon: Activity, items: ['Temperature & Humidity', 'Ultrasonic', 'PIR Motion', 'Gas & Soil', 'Light (LDR)'] },
  { name: 'Displays & Output', icon: Layout, items: ['OLED Displays', 'LCD 16x2', 'TFT Screens', 'LED Matrices', 'Servo & Stepper Motors'] },
  { name: 'Connectivity', icon: Wifi, items: ['Wi-Fi Modules', 'Bluetooth (HC-05)', 'NRF24L01 RF', 'LoRa', 'RFID Readers'] },
  { name: 'Power & Bench', icon: Zap, items: ['Bench Power Supplies', 'Digital Multimeters', 'Oscilloscopes', 'Soldering Stations'] },
  { name: 'Prototyping', icon: Box, items: ['Breadboards', 'Jumper Wires', 'Resistors/Capacitors', 'Relay Modules', 'Motor Drivers'] }
];

const studentBuilds = [
  'Custom robot chassis, wheel mounts & mechanical brackets',
  '3D-printed ultrasonic, camera & IoT sensor enclosures',
  'Snap-fit project cases for ESP32 & Arduino prototypes',
  'Multi-color functional parts modeled in CAD and sliced in-lab',
];

export default function IdeaLab() {
  useSEO({
    title: 'Idea Lab',
    description: 'The RAGECAPZ Robotics, AI and 3D Printing Idea Lab equips students with microcontrollers, sensors, robotics kits, AI vision hardware, and 3D printers.',
    path: '/idea-lab',
  });

  return (
    <div className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6"
          >
            <Cpu className="w-10 h-10 text-primary" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
          >
            Robotics, AI and 3D Printing Lab
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            THE <span className="text-gradient">IDEA LAB</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mb-8"
          >
            A dedicated Robotics, AI and 3D Printing Lab where students design, fabricate, and build working prototypes using electronics, microcontrollers, sensors, IoT, and rapid 3D printing.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact" className="btn-primary">Book Lab Time</Link>
          </motion.div>
        </div>

        <div className="relative mb-24">
          <div className="aspect-video rounded-3xl bg-surface border border-white/10 overflow-hidden flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-[url('/idealab.jpeg')] bg-cover bg-center opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <h2 className="relative z-10 text-3xl font-display font-bold tracking-widest text-white/50 uppercase">Lab Environment</h2>
          </div>
        </div>

        {/* 3D Printing & Rapid Prototyping Showcase */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="glass-card p-8 md:p-12 border-primary/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                  <Printer className="w-3.5 h-3.5" /> Lab Equipment & Student Builds
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                  3D PRINTING & <span className="text-gradient">RAPID PROTOTYPING</span>
                </h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Equipped with an enclosed <strong className="text-white">Anycubic Kobra S1</strong> high-speed 3D printer and <strong className="text-white">Anycubic ACE</strong> multi-filament system, students take projects from CAD design straight to physical hardware.
                </p>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3">
                  What Students Will Make
                </h3>
                <ul className="space-y-2.5">
                  {studentBuilds.map((item) => (
                    <li key={item} className="text-sm text-gray-300 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                  <img
                    loading="lazy"
                    src="/idealab/3d-printer-kobra-s1.jpg"
                    alt="Anycubic Kobra S1 3D printer and ACE unit in RAGECAPZ Idea Lab"
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-3 text-xs text-gray-400">
                    Anycubic Kobra S1 &amp; ACE Multi-Filament Unit
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                  <img
                    loading="lazy"
                    src="/idealab/3d-printer-printing.jpg"
                    alt="3D printing custom sensor enclosures and brackets in the Idea Lab"
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-3 text-xs text-gray-400">
                    Custom Sensor Enclosures &amp; Mounts Printing Live
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-center mb-12">AVAILABLE <span className="text-gradient">TECHNOLOGY</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((eq, index) => {
              const Icon = eq.icon;
              return (
                <motion.div
                  key={eq.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{eq.name}</h3>
                  </div>
                  <ul className="space-y-2">
                    {eq.items.map(item => (
                      <li key={item} className="text-sm text-gray-400 flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-white/20 before:mr-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
