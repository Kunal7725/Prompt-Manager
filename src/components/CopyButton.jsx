import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { copyToClipboard, showToast } from '../utils/helpers';

const CopyButton = ({ text, className = '', size = 'sm' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.stopPropagation();
    
    const success = await copyToClipboard(text);
    
    if (success) {
      setCopied(true);
      showToast('Copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } else {
      showToast('Failed to copy to clipboard', 'error');
    }
  };

  const iconSize = size === 'sm' ? 16 : size === 'md' ? 20 : 24;
  const buttonSize = size === 'sm' ? 'p-2' : size === 'md' ? 'p-2.5' : 'p-3';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleCopy}
      className={`${buttonSize} rounded-lg bg-primary-100 hover:bg-primary-200 dark:bg-primary-800 dark:hover:bg-primary-700 text-primary-700 dark:text-primary-300 transition-colors ${className}`}
      title="Copy to clipboard"
    >
      {copied ? (
        <Check size={iconSize} className="text-green-600" />
      ) : (
        <Copy size={iconSize} />
      )}
    </motion.button>
  );
};

export default CopyButton;