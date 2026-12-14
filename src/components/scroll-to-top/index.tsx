import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollToTop } from '@/hooks/useScrollToTop';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const ScrollToTop: React.FC = () => {
  const { isVisible, scrollToTop } = useScrollToTop();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="btnScrollTop"
          title="Go to top"
          className="scroll-top-btn"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 30 }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 4px 12px rgba(var(--brand-rgb, 127, 166, 129), 0.4)',
          }}
          whileTap={{ scale: 0.95 }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 25,
          }}
          style={{
            position: 'fixed',
            // Centred on the same vertical axis as the floating call button
            // (.phone-group: 100px box at right -5px => centre 45px from edge).
            bottom: '20px',
            right: '21px',
            zIndex: 1000,
            cursor: 'pointer',
            width: '48px',
            height: '48px',
            padding: 0,
            border: '1.5px solid var(--brand, #7fa681)',
            background: '#ffffff',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
          }}
        >
            <KeyboardArrowUpIcon
              className="fas fa-chevron-up"
              sx={{ fontSize: 26, color: 'var(--brand, #7fa681)' }}
            />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;


