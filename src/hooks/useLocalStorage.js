import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

export const usePrompts = () => {
  const [prompts, setPrompts] = useLocalStorage('prompts', []);
  
  // Get current user to scope prompts per user
  const getCurrentUser = () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  };
  
  const getUserPrompts = () => {
    const user = getCurrentUser();
    if (!user) return [];
    const userPrompts = localStorage.getItem(`prompts_${user.id}`);
    return userPrompts ? JSON.parse(userPrompts) : [];
  };
  
  const setUserPrompts = (newPrompts) => {
    const user = getCurrentUser();
    if (user) {
      localStorage.setItem(`prompts_${user.id}`, JSON.stringify(newPrompts));
    }
  };
  
  const [userPrompts, setUserPromptsState] = useState(getUserPrompts());

  const addPrompt = (prompt) => {
    const newPrompt = {
      id: Date.now().toString(),
      prompt: prompt.prompt,
      category: prompt.category,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [newPrompt, ...userPrompts];
    setUserPrompts(updated);
    setUserPromptsState(updated);
    return newPrompt;
  };

  const deletePrompt = (id) => {
    const updated = userPrompts.filter(p => p.id !== id);
    setUserPrompts(updated);
    setUserPromptsState(updated);
  };

  const updatePrompt = (id, updates) => {
    const updated = userPrompts.map(p => 
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );
    setUserPrompts(updated);
    setUserPromptsState(updated);
  };

  return { prompts: userPrompts, addPrompt, deletePrompt, updatePrompt };
};