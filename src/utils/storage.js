export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

export const getFromLocalStorage = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error getting from localStorage:', error);
    return null;
  }
};

export const calculateStressScore = (answers) => {
  let totalScore = 0;
  const maxScore = 100;
  
  Object.values(answers).forEach(answer => {
    totalScore += answer;
  });
  
  const normalizedScore = Math.min((totalScore / 60) * 100, 100);
  return Math.round(normalizedScore);
};

export const getStressLevel = (score) => {
  if (score <= 25) return { level: 'Low Stress', color: 'green' };
  if (score <= 50) return { level: 'Mild Stress', color: 'yellow' };
  if (score <= 75) return { level: 'Moderate Stress', color: 'orange' };
  return { level: 'High Stress', color: 'red' };
};
