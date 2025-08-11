'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface WhatsAppButtonProps {
  groupLink?: string;
  message?: string;
}

const WhatsAppButton = ({ 
  groupLink = "https://chat.whatsapp.com/your-group-link", 
  message = "Join our NASA Space Apps Kerala community on WhatsApp!"
}: WhatsAppButtonProps) => {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  
  const showTooltip = () => setIsTooltipVisible(true);
  const hideTooltip = () => setIsTooltipVisible(false);

  return (
    <div className="fixed bottom-12 right-18 z-50">
      {/* Tooltip - positioned to the left instead of above */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, x: -10 }}
        animate={{ 
          opacity: isTooltipVisible ? 1 : 0, 
          scale: isTooltipVisible ? 1 : 0.8,
          x: isTooltipVisible ? 0 : -10 
        }}
        transition={{ duration: 0.3 }}
        className="absolute right-full mr-4 top-1/2 -translate-y-1/2 w-64 rounded-xl bg-white p-4 text-center font-medium text-gray-800 shadow-xl"
      >
        <p className="text-base">{message}</p>
        <div className="absolute top-1/2 -right-2 h-4 w-4 -translate-y-1/2 rotate-45 bg-white"></div>
      </motion.div>
      
      {/* Button with pulse effect */}
      <div className="relative">
        {/* Pulse animation */}
        <span className="absolute -inset-4 animate-ping rounded-full bg-[#25D366]/30 opacity-75"></span>
        <span className="absolute -inset-8 rounded-full bg-[#25D366]/20"></span>
        
        {/* Main button */}
        <motion.a
          href={groupLink}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-110"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onMouseEnter={showTooltip}
          onMouseLeave={hideTooltip}
          onClick={showTooltip}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="white"
            className="drop-shadow-md"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.116-.177.242-.076.458.101.216.449.916 1.417 1.485.896.519 1.488.642 1.732.714.173.05.376.066.506-.173.159-.259.318-.663.49-1.079.101-.26.231-.218.39-.13.158.086 1.028.483 1.207.572.173.086.288.129.332.202.043.72.043.346-.101.662z"/>
          </svg>
        </motion.a>
      </div>
    </div>
  );
};

export default WhatsAppButton;