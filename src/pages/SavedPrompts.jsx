import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Download, BookOpen } from 'lucide-react';
import jsPDF from 'jspdf';
import PromptCard from '../components/PromptCard';
import { usePrompts } from '../hooks/useLocalStorage';
import { categories } from '../data/categories';
import { showToast } from '../utils/helpers';

const SavedPrompts = () => {
  const { prompts, deletePrompt } = usePrompts();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesSearch = prompt.prompt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !filterCategory || prompt.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [prompts, searchTerm, filterCategory]);

  const exportToPDF = () => {
    if (filteredPrompts.length === 0) {
      showToast('No prompts to export', 'error');
      return;
    }

    try {
      const doc = new jsPDF();
      const pageHeight = doc.internal.pageSize.height;
      let yPosition = 20;

      // Title
      doc.setFontSize(20);
      doc.setTextColor(139, 69, 19); // Purple color
      doc.text('Prompt Manager - Saved Prompts', 20, yPosition);
      yPosition += 20;

      // Export info
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text(`Exported on: ${new Date().toLocaleDateString()}`, 20, yPosition);
      doc.text(`Total prompts: ${filteredPrompts.length}`, 20, yPosition + 10);
      yPosition += 30;

      filteredPrompts.forEach((prompt, index) => {
        // Check if we need a new page
        if (yPosition > pageHeight - 60) {
          doc.addPage();
          yPosition = 20;
        }

        // Category badge
        doc.setFontSize(10);
        doc.setTextColor(168, 85, 247); // Primary purple
        doc.text(`[${prompt.category}]`, 20, yPosition);
        yPosition += 15;

        // Prompt text
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        const splitText = doc.splitTextToSize(prompt.prompt, 170);
        doc.text(splitText, 20, yPosition);
        yPosition += splitText.length * 5 + 10;

        // Date
        doc.setFontSize(9);
        doc.setTextColor(128, 128, 128);
        doc.text(`Created: ${new Date(prompt.createdAt).toLocaleDateString()}`, 20, yPosition);
        yPosition += 20;

        // Separator line
        if (index < filteredPrompts.length - 1) {
          doc.setDrawColor(200, 200, 200);
          doc.line(20, yPosition, 190, yPosition);
          yPosition += 10;
        }
      });

      doc.save('prompt-manager-export.pdf');
      showToast('PDF exported successfully!', 'success');
    } catch (error) {
      console.error('PDF export error:', error);
      showToast('Failed to export PDF', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-4">
            <BookOpen className="h-16 w-16 text-primary-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Saved Prompts
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Manage and organize your prompt collection
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search prompts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={exportToPDF}
              disabled={filteredPrompts.length === 0}
              className="bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center space-x-2 disabled:cursor-not-allowed"
            >
              <Download size={20} />
              <span>Export PDF</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Prompts Grid */}
        <AnimatePresence>
          {filteredPrompts.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredPrompts.map((prompt, index) => (
                <PromptCard
                  key={prompt.id}
                  prompt={prompt}
                  onDelete={deletePrompt}
                  index={index}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 border border-gray-200 dark:border-gray-700">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {prompts.length === 0 ? 'No prompts saved yet' : 'No prompts match your search'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {prompts.length === 0 
                    ? 'Start creating prompts to see them here!'
                    : 'Try adjusting your search or filter criteria'
                  }
                </p>
                {prompts.length === 0 && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="/"
                    className="inline-flex items-center bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200"
                  >
                    Create Your First Prompt
                  </motion.a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats */}
        {prompts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-600 dark:text-gray-400">
              Showing {filteredPrompts.length} of {prompts.length} prompts
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SavedPrompts;