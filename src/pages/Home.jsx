import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Sparkles } from 'lucide-react';
import CategorySelector from '../components/CategorySelector';
import CopyButton from '../components/CopyButton';
import { usePrompts } from '../hooks/useLocalStorage';
import { validatePrompt, showToast } from '../utils/helpers';

const Home = ({ selectedPrompt }) => {
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState('');
  const { addPrompt } = usePrompts();

  // Handle selected prompt from suggestions
  React.useEffect(() => {
    if (selectedPrompt) {
      setPrompt(selectedPrompt);
    }
  }, [selectedPrompt]);

  const handleSave = () => {
    const validation = validatePrompt(prompt);
    if (!validation.isValid) {
      showToast(validation.error, 'error');
      return;
    }

    if (!category) {
      showToast('Please select a category', 'error');
      return;
    }

    addPrompt({ prompt: prompt.trim(), category });
    setPrompt('');
    setCategory('');
    showToast('Prompt saved successfully!', 'success');
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 's') {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Sparkles className="h-16 w-16 text-primary-600" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Create Amazing Prompts
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Craft, organize, and manage your AI prompts with ease
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter your prompt here... (Ctrl+S to save)"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {prompt.length}/5000 characters
                </span>
                {prompt && (
                  <CopyButton text={prompt} className="ml-2" />
                )}
              </div>
            </div>

            <CategorySelector
              value={category}
              onChange={setCategory}
            />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              disabled={!prompt.trim() || !category}
              className="w-full bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:cursor-not-allowed"
            >
              <Save size={20} />
              <span>Save Prompt</span>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400">
            💡 Tip: Use Ctrl+S to quickly save your prompt, or browse our suggestions for inspiration!
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;