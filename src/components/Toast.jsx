import React, { useEffect, useRef } from 'react';

const Toast = ({ visible, message, type = 'success', onDismiss }) => {
  const fadeAnim = useRef(0);

  useEffect(() => {
    if (visible) {
      fadeAnim.current = 1;
      const timer = setTimeout(() => {
        fadeAnim.current = 0;
        onDismiss && onDismiss();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onDismiss]);

  if (!visible) return null;

  const backgroundColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

  return (
    <div className={`fixed bottom-16 left-4 right-4 p-4 rounded-lg shadow-lg ${backgroundColor} transition-opacity duration-300`} style={{ opacity: fadeAnim.current }}>
      <span className="text-white font-semibold">{message}</span>
    </div>
  );
};

export default Toast;