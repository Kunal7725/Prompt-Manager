import React from 'react';
import { Trash2, Edit3 } from 'lucide-react';
import { motion } from 'framer-motion';
import CopyButton from './CopyButton';
import { formatDate } from '../utils/helpers';

const PromptCard = ({ prompt, onDelete, onEdit, index }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this prompt?')) {
      onDelete(prompt.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -2, shadow: '0 10px 25px rgba(0,0,0,0.1)' }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-800 dark:text-primary-200`}>
          {prompt.category}
        </span>
        <div className="flex gap-2">
          <CopyButton text={prompt.prompt} />
          {onEdit && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onEdit(prompt)}
              className="p-2 rounded-lg bg-accent-100 hover:bg-accent-200 dark:bg-accent-800 dark:hover:bg-accent-700 text-accent-700 dark:text-accent-300 transition-colors"
              title="Edit prompt"
            >
              <Edit3 size={16} />
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="p-2 rounded-lg bg-red-100 hover:bg-red-200 dark:bg-red-800 dark:hover:bg-red-700 text-red-700 dark:text-red-300 transition-colors"
            title="Delete prompt"
          >
            <Trash2 size={16} />
          </motion.button>
        </div>
      </div>
      
      <p className="text-gray-800 dark:text-gray-200 mb-4 leading-relaxed">
        {prompt.prompt}
      </p>
      
      <div className="text-sm text-gray-500 dark:text-gray-400">
        Created: {formatDate(prompt.createdAt)}
      </div>
    </motion.div>
  );
};

export default PromptCard;