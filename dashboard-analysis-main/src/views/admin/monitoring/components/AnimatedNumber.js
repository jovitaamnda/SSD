import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

// Fungsi untuk memformat angka
const formatNumber = (num) => {
  if (num >= 1e9)
    return (num / 1e9) % 1 === 0
      ? (num / 1e9).toFixed(0).replace('.', ',') + ' M'
      : (num / 1e9).toFixed(1).replace('.', ',') + ' M';
  if (num >= 1e6)
    return (num / 1e6) % 1 === 0
      ? (num / 1e6).toFixed(0).replace('.', ',') + ' Jt'
      : (num / 1e6).toFixed(1).replace('.', ',') + ' Jt';
  if (num >= 1e3)
    return (num / 1e3) % 1 === 0
      ? (num / 1e3).toFixed(0).replace('.', ',') + ' Rb'
      : (num / 1e3).toFixed(1).replace('.', ',') + ' Rb';
  return num.toLocaleString();
};

// Komponen Animasi Angka
const AnimatedNumber = ({ value }) => {
  const motionValue = useMotionValue(0);
  const roundedValue = useTransform(motionValue, (latest) =>
    formatNumber(Math.round(latest)),
  );
  const [showRaw, setShowRaw] = useState(true); // State untuk menampilkan angka asli

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowRaw(false);
      animate(motionValue, value, { duration: 0.3, ease: 'easeOut' });
    }, 1000);

    return () => clearTimeout(timeout);
  }, [value, motionValue]);

  return (
    <motion.span>{showRaw ? value.toLocaleString() : roundedValue}</motion.span>
  );
};

export default AnimatedNumber;